/* ================= صفحة تسجيل الدخول - نسخة محسنة ================= */
(function() {
  'use strict';
  
  // انتظر تحميل DOM بالكامل
  function whenReady(fn) {
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      setTimeout(fn, 1);
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }
  
  whenReady(function() {
    console.log('✅ login.js loaded');
    
    // ========== Preloader ==========
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('e');
      preloader.addEventListener('transitionend', function(ev) {
        if (ev.propertyName === 'opacity' && getComputedStyle(preloader).opacity === '0') {
          preloader.remove();
        }
      });
      // إخفاء preloader بعد ثانيتين
      setTimeout(function() {
        preloader.classList.add('h');
      }, 2000);
    }
    
    // ========== الوضع الليلي ==========
    const container = document.querySelector('.login-fullpage');
    const themeToggle = document.getElementById('theme-toggle-btn');
    
    function applyTheme(isDark) {
      const root = document.documentElement;
      if (isDark) {
        root.style.setProperty('--bodyB', '#1a1a1a');
        root.style.setProperty('--bodyC', '#e5e5e5');
        root.style.setProperty('--contentB', '#2d2d2d');
        root.style.setProperty('--contentL', '#404040');
        root.style.setProperty('--headC', '#ffffff');
        root.style.setProperty('--notifB', '#1f2937');
        root.style.setProperty('--notifC', '#e5e5e5');
      } else {
        root.style.setProperty('--bodyB', '#f9fafb');
        root.style.setProperty('--bodyC', '#1f2937');
        root.style.setProperty('--contentB', '#ffffff');
        root.style.setProperty('--contentL', '#e5e7eb');
        root.style.setProperty('--headC', '#111827');
        root.style.setProperty('--notifB', '#1f2937');
        root.style.setProperty('--notifC', '#ffffff');
      }
    }
    
    if (container && themeToggle) {
      const savedTheme = localStorage.getItem('standalone-theme');
      if (savedTheme === 'dark') {
        container.classList.add('dark-mode');
        applyTheme(true);
      }
      
      themeToggle.addEventListener('click', function() {
        container.classList.toggle('dark-mode');
        const isDark = container.classList.contains('dark-mode');
        localStorage.setItem('standalone-theme', isDark ? 'dark' : 'light');
        applyTheme(isDark);
      });
    }
    
    // ========== دالة الإشعارات ==========
    window.notify = function(e) {
      const toast = document.getElementById("toastMessage");
      if (toast) {
        toast.innerText = e;
        toast.classList.add("active");
        setTimeout(function() { toast.classList.remove("active"); }, 3000);
      }
    };
    
    // ========== جلب معلومات المستخدم ==========
    async function getUserInfo(accessToken) {
      try {
        notify("جارٍ تسجيل الدخول...");
        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: "Bearer " + accessToken }
        });
        if (!res.ok) throw new Error("Failed to fetch user info");
        const user = await res.json();
        
        // حفظ البيانات
        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem("userName", user.name);
        localStorage.setItem("userEmail", user.email);
        localStorage.setItem("userPicture", user.picture || "");
        if (!localStorage.getItem("userJoinDate")) {
          localStorage.setItem("userJoinDate", new Date().toLocaleDateString("en-US", {
            year: "numeric", month: "short", day: "numeric"
          }));
        }
        
        // إذا كانت النافذة منبثقة
        if (window.opener && !window.opener.closed) {
          window.opener.postMessage({ type: "loginSuccess", user: { name: user.name, email: user.email, image: user.picture } }, window.location.origin);
          window.opener.postMessage({ type: "storageUpdate" }, window.location.origin);
          notify("تم تسجيل الدخول بنجاح!");
          setTimeout(function() { window.close(); }, 1500);
        } else {
          const returnUrl = new URLSearchParams(window.location.search).get("cbu") || "/";
          notify("تم تسجيل الدخول بنجاح!");
          setTimeout(function() { window.location.href = returnUrl; }, 1000);
        }
      } catch (error) {
        console.error(error);
        notify("فشل تسجيل الدخول.");
      }
    }
    
    // ========== تهيئة Google OAuth ==========
    function initGSI() {
      if (typeof google !== 'undefined' && google.accounts && google.accounts.oauth2) {
        const clientId = MODWEEB_CONFIG && MODWEEB_CONFIG.google ? MODWEEB_CONFIG.google.clientId : "36053852280-iqmfrcu1m2vd8ai6sc4e10r6afaiiln0.apps.googleusercontent.com";
        
        const client = google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: "openid profile email",
          callback: function(response) {
            if (response && response.access_token) {
              getUserInfo(response.access_token);
            } else {
              notify("فشل المصادقة.");
            }
          }
        });
        
        const loginBtn = document.getElementById("custom-google-btn");
        if (loginBtn) {
          loginBtn.addEventListener("click", function() {
            client.requestAccessToken();
          });
        }
        
        // ضبط حجم النافذة المنبثقة
        if (window.opener) {
          try { window.resizeTo(500, 600); } catch(e) {}
        }
      } else {
        console.warn('Google GSI not loaded yet, retrying...');
        setTimeout(initGSI, 500);
      }
    }
    
    // انتظر تحميل Google GSI
    if (typeof google !== 'undefined' && google.accounts) {
      initGSI();
    } else {
      window.addEventListener('load', function() {
        if (typeof google !== 'undefined' && google.accounts) {
          initGSI();
        } else {
          console.error('Google GSI failed to load');
          notify("فشل تحميل مكتبة جوجل.");
        }
      });
    }
  });
})();
