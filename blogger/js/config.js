/* ================= إعدادات Modweeb ================= */
const MODWEEB_CONFIG = {
  // إعدادات Firebase
  firebase: {
    apiKey: "AIzaSyARNChqcvwuAZZ2xIOoyP8xKFki3tUQkMs",
    authDomain: "modweeb-c6205.firebaseapp.com",
    projectId: "modweeb-c6205",
    storageBucket: "modweeb-c6205.firebasestorage.app",
    messagingSenderId: "496279904811",
    appId: "1:496279904811:web:6cd220a35a0843fe7dc06e"
  },
  
  // إعدادات Google OAuth
  google: {
    clientId: "36053852280-iqmfrcu1m2vd8ai6sc4e10r6afaiiln0.apps.googleusercontent.com"
  },
  
  // إعدادات الموقع
  site: {
    name: "Tools Modweeb",
    url: "https://modweeb.com",
    email: "modweeb3@gmail.com",
    github: "https://github.com/modweeb-widget"
  },
  
  // روابط API
  apis: {
    ipLookup: "https://api.ipify.org?format=json",
    userInfo: "https://www.googleapis.com/oauth2/v3/userinfo"
  }
};

// تجميد الكائن لمنع التعديل
Object.freeze(MODWEEB_CONFIG);
