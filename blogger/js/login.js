/* ================= صفحة تسجيل الدخول ================= */

// Preloader
(function(w,d){
  const e=d.getElementById('preloader');
  if(e){
    e.classList.add('e');
    e.addEventListener('transitionend',(ev)=>{
      if(ev.propertyName==='opacity'&&getComputedStyle(e).opacity==='0')e.remove();
    });
    d.addEventListener('DOMContentLoaded',()=>setTimeout(()=>e.classList.add('h'),1500));
  }
})(window,document);

// الوضع الليلي
(function(){
  const c=document.querySelector('.login-fullpage');
  const t=document.getElementById('theme-toggle-btn');
  if(!c||!t)return;
  const s=localStorage.getItem('standalone-theme');
  if(s==='dark'){c.classList.add('dark-mode');applyTheme(c,true);}
  t.addEventListener('click',()=>{
    c.classList.toggle('dark-mode');
    const isDark=c.classList.contains('dark-mode');
    localStorage.setItem('standalone-theme',isDark?'dark':'light');
    applyTheme(c,isDark);
  });
  function applyTheme(ce,isDark){
    const root=document.documentElement;
    if(isDark){
      root.style.setProperty('--bodyB','#1a1a1a');
      root.style.setProperty('--bodyC','#e5e5e5');
      root.style.setProperty('--contentB','#2d2d2d');
      root.style.setProperty('--contentL','#404040');
      root.style.setProperty('--headC','#ffffff');
      root.style.setProperty('--notifB','#1f2937');
      root.style.setProperty('--notifC','#e5e5e5');
    }else{
      root.style.setProperty('--bodyB','#f9fafb');
      root.style.setProperty('--bodyC','#1f2937');
      root.style.setProperty('--contentB','#ffffff');
      root.style.setProperty('--contentL','#e5e7eb');
      root.style.setProperty('--headC','#111827');
      root.style.setProperty('--notifB','#1f2937');
      root.style.setProperty('--notifC','#ffffff');
    }
  }
})();

// دالة الإشعارات
function notify(e){
  const o=document.getElementById("toastMessage");
  if(o){o.innerText=e;o.classList.add("active");setTimeout(()=>o.classList.remove("active"),3000);}
}

// جلب معلومات المستخدم
async function getUserInfo(e){
  try{
    notify("جارٍ تسجيل الدخول...");
    const o=await fetch("https://www.googleapis.com/oauth2/v3/userinfo",{
      headers:{Authorization:"Bearer "+e}
    });
    if(!o.ok)throw new Error("Failed");
    const t=await o.json();
    
    if(window.opener&&!window.opener.closed){
      localStorage.setItem("userLoggedIn","true");
      localStorage.setItem("userName",t.name);
      localStorage.setItem("userEmail",t.email);
      localStorage.setItem("userPicture",t.picture);
      if(!localStorage.getItem("userJoinDate")){
        localStorage.setItem("userJoinDate",(new Date).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}));
      }
      window.opener.postMessage({type:"loginSuccess",user:{name:t.name,email:t.email,image:t.picture}},window.location.origin);
      window.opener.postMessage({type:"storageUpdate"},window.location.origin);
      notify("تم تسجيل الدخول بنجاح!");
      setTimeout(()=>window.close(),1500);
    }else{
      localStorage.setItem("userLoggedIn","true");
      localStorage.setItem("userName",t.name);
      localStorage.setItem("userEmail",t.email);
      localStorage.setItem("userPicture",t.picture);
      if(!localStorage.getItem("userJoinDate")){
        localStorage.setItem("userJoinDate",(new Date).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}));
      }
      const returnUrl=new URLSearchParams(window.location.search).get("cbu")||"/";
      notify("تم تسجيل الدخول بنجاح!");
      setTimeout(()=>window.location.href=returnUrl,1000);
    }
  }catch(e){
    console.error(e);
    notify("فشل تسجيل الدخول.");
  }
}

// تهيئة Google OAuth
let client;
function initGSI(){
  if("undefined"!=typeof google&&void 0!==google.accounts){
    client=google.accounts.oauth2.initTokenClient({
      client_id:MODWEEB_CONFIG.google.clientId,
      scope:"openid profile email",
      callback:e=>{if(e&&e.access_token){getUserInfo(e.access_token);}else{notify("فشل المصادقة.");}}
    });
    document.getElementById("custom-google-btn").addEventListener("click",()=>{client.requestAccessToken();});
    if(window.opener){try{window.resizeTo(500,600);}catch(e){}}
  }else{notify("فشل تحميل Google GSI.");}
}

if(typeof google!=='undefined'&&google.accounts){initGSI();}else{window.onload=function(){if(typeof google!=='undefined'&&google.accounts){initGSI();}};}
