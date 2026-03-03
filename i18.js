   const translations = {

  en: {
    "nav.services": "services",
    "nav.projects": "projects",
    "nav.contact": "contact us",
    "nav.skills": "skills",
    "hero.greeting": "Hello, I'm yousef",
    "hero.title": "I'm a software developer",
    "hero.subtitle": "I'm building amazing websites",
    "hero.cta": "view my work",
    "services.title": "services",
    "services.webdev.title": "Web Development",
    "services.webdev.desc": "Create and Develop Websites using HTML and CSS",
    "services.chatbot.title": "Chatbot Development",
    "services.chatbot.desc": "Design and develop chatbots with Python and Data Encryption",
    "services.games.title": "2D Game Development",
    "services.games.desc": "Designing and developing video games with a complete working game Engine",
    "contact.title": "contact us",
    "contact.infoTitle": "Web Development",
    "contact.info": "email: yhlmm2000@gmail.com\nnumber:01011418428\nthe adress : Tanta, El Mahalla El Kubra",
    "skills.title": "skills",
    "skills.web.title": "Web Development skills",
    "skills.web.desc": "we have atalent of code by html and CSS as abuilding unit of Websites",
    "skills.tools.title": "Web Development skills",
    "skills.tools.desc": "we can use word,excel,powerpoint,canva,flutterflow,visual studio code ."
  },
  ar: {
    "nav.services": "الخدمات",
    "nav.projects": "المشاريع",
    "nav.contact": "اتصل بنا",
    "nav.skills": "المهارات",
    "hero.greeting": "مرحباً، أنا يوسف",
    "hero.title": "أنا مطور برمجيات",
    "hero.subtitle": "أبني مواقع رائعة",
    "hero.cta": "عرض أعمالي",
    "services.title": "الخدمات",
    "services.webdev.title": "تطوير الويب",
    "services.webdev.desc": "إنشاء وتطوير مواقع باستخدام HTML و CSS",
    "services.chatbot.title": "تطوير روبوتات الدردشة",
    "services.chatbot.desc": "تصميم وتطوير روبوتات دردشة باستخدام بايثون وتشفير البيانات",
    "services.games.title": "تطوير ألعاب ثنائية الأبعاد",
    "services.games.desc": "تصميم وتطوير ألعاب فيديو بمحرك ألعاب كامل",
    "contact.title": "اتصل بنا",
    "contact.infoTitle": "خدمات الويب",
    "contact.info": "البريد الإلكتروني: yhlmm2000@gmail.com\nرقم:01011418428\nالعنوان: طنطا، المحلة الكبرى",
    "skills.title": "المهارات",
    "skills.web.title": "مهارات تطوير الويب",
    "skills.web.desc": "لدينا موهبة في الترميز بـ HTML و CSS كوحدة بناء للمواقع",
    "skills.tools.title": "أدوات ومهارات",
    "skills.tools.desc": "يمكننا استخدام Word و Excel و PowerPoint و Canva و Flutterflow و Visual Studio Code."
  }
};

function setLanguage(lang) {
  const root = document.documentElement;
  const dict = translations[lang] || translations.en;
  root.lang = lang === 'ar' ? 'ar' : 'en';
  root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = dict[key] || translations.en[key];
    if (!text) return;
    // preserve simple HTML structure inside hero.greeting when present
    if (el.tagName.toLowerCase() === 'h2' && key === 'hero.greeting' && text.includes('\n')) {
      el.innerHTML = text.replace(/\n/g, '<br>');
    } else {
      el.textContent = text;
    }
  });
  localStorage.setItem('site-lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  const enBtn = document.getElementById('lang-en');
  const arBtn = document.getElementById('lang-ar');
  enBtn && enBtn.addEventListener('click', () => setLanguage('en'));
  arBtn && arBtn.addEventListener('click', () => setLanguage('ar'));
  const saved = localStorage.getItem('site-lang') || (navigator.language && navigator.language.startsWith('ar') ? 'ar' : 'en');
  setLanguage(saved);
}); 
