// رسالة ترحيب تظهر داخل الصفحة عند الضغط على الزر
const welcomeBtn = document.getElementById('welcomeBtn');
const welcomeMessage = document.getElementById('welcomeMessage');

welcomeBtn.addEventListener('click', function () {
  welcomeMessage.textContent = 'أهلاً بيك! نتمنى لك جولة مفيدة للتعرف على Google Drive.';
});

// زر لتغيير مظهر الصفحة بين الوضع الفاتح والداكن
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('dark');
});

// نصيحة أمان إضافية
const tips = [
  'تأكد دائماً من هوية الأشخاص قبل منحهم صلاحية الوصول إلى ملفاتك.',
  'استخدم التحقق بخطوتين لزيادة حماية حسابك.',
  'راجع إعدادات المشاركة واحذف صلاحية الوصول عند انتهاء الحاجة إليها.'
];
let tipIndex = 0;
document.getElementById('tipsBtn').addEventListener('click', function () {
  document.getElementById('tipMessage').textContent = tips[tipIndex];
  tipIndex = (tipIndex + 1) % tips.length;
});

// قائمة تنقل مناسبة لشاشات الهاتف
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', function () {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});
