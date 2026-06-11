/* ================= حماية الكود ================= */

(function() {
  // حقوق الملكية
  console.log(`
  🛠️  Modweeb Tools v1.0
  © ${new Date().getFullYear()} Modweeb Design
  📧 ${MODWEEB_CONFIG.site.email}
  🔗 ${MODWEEB_CONFIG.site.github}
  `);
  
  // التحقق من النطاق المسموح
  const allowedDomains = [
    'blogspot.com',
    'modweeb.com',
    'localhost'
  ];
  
  const isAllowed = allowedDomains.some(domain => 
    window.location.hostname.includes(domain)
  );
  
  if (!isAllowed) {
    console.warn('⚠️ هذا الكود محمي ولا يمكن استخدامه في هذا النطاق');
    document.body.innerHTML = '<div style="text-align:center;padding:50px;"><h1>⛔ هذا الكود محمي</h1><p>لا يمكن استخدام هذا القالب في هذا النطاق</p></div>';
    throw new Error('Unauthorized domain');
  }
  
  // حماية بسيطة من النسخ
  document.addEventListener('contextmenu', function(e) {
    // السماح بالنقر اليمين لكن مع تحذير
    console.log('Modweeb Tools - جميع الحقوق محفوظة');
  });
  
  // تعطيل مفاتيح المطور (اختياري)
  document.onkeydown = function(e) {
    if (e.keyCode == 123) { // F12
      e.preventDefault();
      return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 73) { // Ctrl+Shift+I
      e.preventDefault();
      return false;
    }
    if (e.ctrlKey && e.keyCode == 85) { // Ctrl+U
      e.preventDefault();
      return false;
    }
  };
})();
