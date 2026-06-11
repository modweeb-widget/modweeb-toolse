(function() {
  'use strict';
  const CONFIG = { google: { clientId: "36053852280-iqmfrcu1m2vd8ai6sc4e10r6afaiiln0.apps.googleusercontent.com" } };

  function whenReady(fn) {
    if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(fn, 1);
    else document.addEventListener('DOMContentLoaded', fn);
  }

  whenReady(function() {
    console.log('✅ login-bundle v2 loaded');

    // ========== Preloader (يختفي بعد 2.5 ثانية) ==========
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('e');
      setTimeout(function() {
        preloader.classList.add('h');
        preloader.addEventListener('transitionend', function() {
          preloader.style.display = 'none';
        });
      }, 2500);
    }

    // ========== الوضع الليلي (CSS variables handled by class) ==========
    const container = document.querySelector('.login-fullpage');
    const themeToggle = document.getElementById('theme-toggle-btn');
    if (container && themeToggle) {
      if (localStorage.getItem('standalone-theme') === 'dark') {
        container.classList.add('dark-mode');
      }
      themeToggle.addEventListener('click', function() {
        container.classList.toggle('dark-mode');
        localStorage.setItem('standalone-theme', container.classList.contains('dark-mode') ? 'dark' : 'light');
      });
    }

    // ========== الإشعارات ==========
    window.notify = function(msg) {
      const toast = document.getElementById('toastMessage');
      if (toast) {
        toast.innerText = msg;
        toast.classList.add('active');
        clearTimeout(window._notifyTimeout);
        window._notifyTimeout = setTimeout(function() { toast.classList.remove('active'); }, 3000);
      }
    };

    // ========== Google OAuth ==========
    function initGSI() {
      if (typeof google === 'undefined' || !google.accounts || !google.accounts.oauth2) {
        return setTimeout(initGSI, 500);
      }
      const client = google.accounts.oauth2.initTokenClient({
        client_id: CONFIG.google.clientId,
        scope: "openid profile email",
        callback: async function(resp) {
          if (resp.error) return notify("فشل المصادقة");
          try {
            notify("جارٍ تسجيل الدخول...");
            const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
              headers: { Authorization: `Bearer ${resp.access_token}` }
            });
            const user = await res.json();
            localStorage.setItem("userLoggedIn", "true");
            localStorage.setItem("userName", user.name);
            localStorage.setItem("userEmail", user.email);
            localStorage.setItem("userPicture", user.picture || "");
            if (!localStorage.getItem("userJoinDate")) {
              localStorage.setItem("userJoinDate", new Date().toLocaleDateString("en-US", { year:"numeric", month:"short", day:"numeric" }));
            }
            if (window.opener && !window.opener.closed) {
              window.opener.postMessage({ type:"loginSuccess", user:{ name:user.name, email:user.email, image:user.picture } }, window.location.origin);
              window.opener.postMessage({ type:"storageUpdate" }, window.location.origin);
              notify("تم تسجيل الدخول بنجاح!");
              setTimeout(function() { window.close(); }, 1500);
            } else {
              const returnUrl = new URLSearchParams(window.location.search).get("cbu") || "/";
              notify("تم تسجيل الدخول بنجاح!");
              setTimeout(function() { window.location.href = returnUrl; }, 1000);
            }
          } catch(e) {
            console.error(e);
            notify("فشل تسجيل الدخول");
          }
        }
      });
      var btn = document.getElementById('custom-google-btn');
      if (btn) btn.addEventListener('click', function() { client.requestAccessToken(); });
    }

    initGSI();
  });
})();
