/* ================= نظام المصادقة ================= */

// دالة الإشعارات
function notify(e) {
  if (window.PU && "function" == typeof PU.tNtf) {
    PU.tNtf(e);
  } else {
    const toast = document.getElementById("toastMessage");
    if (toast) {
      toast.innerText = e;
      toast.classList.add("active");
      setTimeout(() => toast.classList.remove("active"), 3000);
    }
  }
}

// تحديث حالة الحساب
function updateAccountStatus() {
  let e = document.querySelector(".acntW"),
      t = document.querySelector(".tAcnt>span");
  if (!e || !t) return;
  
  let n = "true" === localStorage.getItem("userLoggedIn"),
      o = localStorage.getItem("userName"),
      a = localStorage.getItem("userPicture");
      
  if (n) {
    e.innerHTML = `<a href='/p/account.html' aria-label='الحساب'>
      <svg class='line' viewBox='0 0 24 24'>
        <path d='M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z'></path>
        <path d='M20.5899 22C20.5899 18.13 16.7399 15 11.9999 15C7.25991 15 3.40991 18.13 3.40991 22'></path>
      </svg></a>
      <button type='button' aria-label='تسجيل الخروج' onclick='handleLogout(this)'>
        <svg class='line' viewBox='0 0 24 24'>
          <path d='M17.4399 14.62L19.9999 12.06L17.4399 9.5'></path>
          <path d='M9.76001 12.0601H19.93'></path>
          <path d='M11.76 20C7.34001 20 3.76001 17 3.76001 12C3.76001 7 7.34001 4 11.76 4'></path>
        </svg></button>`;
        
    if (a) {
      t.innerHTML = `<img src='${a}' alt='${o||"ملف"}'/>`;
    } else if (o) {
      t.innerHTML = `<b>${o[0]}</b>`;
    } else {
      t.innerHTML = "<i></i>";
    }
  } else {
    e.innerHTML = `<button type='button' aria-label='تسجيل الدخول' onclick='showLoginPopup()'>
      <svg class='line' viewBox='0 0 24 24'>
        <path d='M11.6801 14.62L14.2401 12.06L11.6801 9.5'/>
        <path d='M4 12.0601H14.17'/>
        <path d='M12 4C16.42 4 20 7 20 12C20 17 16.42 20 12 20'/>
      </svg></button>`;
    t.innerHTML = "<i></i>";
  }
}

// تسجيل الخروج
function handleLogout(e) {
  if (e) e.disabled = true;
  notify("تم تسجيل الخروج!");
  localStorage.clear();
  updateAccountStatus();
}

// عرض نافذة تسجيل الدخول
function showLoginPopup() {
  let e = encodeURIComponent(window.location.pathname);
  window.open("/p/login.html?cbu=" + e, "loginPopup", "width=500,height=600,scrollbars=yes");
}

// معالجة نجاح تسجيل الدخول
function handleLoginSuccess(e) {
  if (e.data.type === "loginSuccess" || e.data.type === "storageUpdate") {
    let n = e.data.user;
    
    if (e.data.type === "storageUpdate" || !n) {
      n = {
        name: localStorage.getItem("userName"),
        email: localStorage.getItem("userEmail"),
        image: localStorage.getItem("userPicture")
      };
    }
    
    if (n && n.name) {
      localStorage.setItem("userLoggedIn", "true");
      localStorage.setItem("userName", n.name);
      localStorage.setItem("userPicture", n.image || "");
      localStorage.setItem("userEmail", n.email || "");
      
      if (!localStorage.getItem("userJoinDate")) {
        localStorage.setItem("userJoinDate", new Date().toLocaleDateString("ar-SA"));
      }
      
      notify(`أهلاً بك، ${n.name}!`);
      updateAccountStatus();
    }
  }
}

// مستمعي الأحداث
document.addEventListener("DOMContentLoaded", updateAccountStatus);
window.addEventListener("storage", updateAccountStatus);
window.addEventListener("message", handleLoginSuccess);
window.addEventListener("pageshow", function(event) {
  if (event.persisted || performance.navigation.type === 2) {
    updateAccountStatus();
  }
});

// تحديث دوري
setInterval(updateAccountStatus, 2000);
