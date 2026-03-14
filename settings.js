// Complete working settings.js - all buttons have click handlers + translations
// This file fixes all button clicks and translations for the dog hotel website
// Made by student for learning project

// ===== TRANSLATIONS =====
const translations = {
  en: {
    // Navigation (shared across all pages)
    "nav_home": "Home",
    "nav_facilities": "Facilities", 
    "nav_packages": "Packages",
    "nav_reservations": "Reservations",
    "nav_settings": "Settings",
    "nav_contact": "Contact Us",
    
    // Index page content
    "index_welcome_title": "Welcome to Loving Homes",
    "index_welcome_p1": "Welcome to Loving Homes, the premier dog hotel in Hong Kong. Our goal is to provide a safe, comfortable and enjoyable environment for dogs while their owners are away. We understand that pets are part of the family, which is why we treat every dog that stays with us with care, patience and attention.",
    "index_welcome_p2": "At Loving Homes, we focus on creating an environment where dogs can feel relaxed and happy. Our trained staff members supervise all activities and make sure every dog receives the exercise, rest and care they need throughout their stay.",
    "index_services_title": "Our Services",
    "index_services_intro": "We provide a wide range of services designed to keep dogs active, healthy and entertained. Some of the main services we offer include:",
    "index_service_1": "Comfortable sleeping areas designed for dogs of different sizes",
    "index_service_2": "Daily outdoor walks and supervised playtime",
    "index_service_3": "Professional grooming services including washing and trimming",
    "index_service_4": "Healthy feeding schedules based on each dog's needs",
    "index_service_5": "24/7 supervision by trained staff members",
    "index_facilities_title": "Modern Facilities",
    "index_facilities_desc": "Our facilities are designed to give dogs enough space to move freely and enjoy their stay. We provide both indoor and outdoor areas where dogs can relax, play and socialize safely. Each area is regularly cleaned and maintained to ensure the highest level of hygiene and comfort.",
    "index_packages_title": "Flexible Packages",
    "index_packages_desc": "Every dog has different needs, which is why we offer several packages that owners can choose from. Whether your dog needs a short stay, a full day of activities, or grooming services, our packages are designed to give pets the best possible experience.",
    "index_belief_p": "At Loving Homes, we believe that a happy dog means a happy owner. Our team works hard to ensure every dog receives the care, attention and love they deserve.",
    
    // Facilities page
    "grooming_spa": "Grooming Spa",
    "grooming_desc": "Professional grooming and pampering to keep your dog looking its best.",
    "grooming_extra": "Our grooming spa provides washing, brushing, trimming and nail care services performed by trained staff. We ensure that every dog receives gentle care and attention so they feel relaxed and comfortable during the grooming process.",
    "forest_walks": "Forest Walks",
    "forest_desc": "Take your dog for scenic walks through safe and supervised forest trails.",
    "forest_extra": "Our daily forest walks allow dogs to explore nature, exercise their muscles and enjoy fresh air. Each walk is supervised by experienced staff members to make sure all dogs remain safe while having fun.",
    "grass_area": "Private Grass Area",
    "grass_desc": "Spacious and secure outdoor area for play and exercise.",
    "grass_extra": "The private grass area gives dogs a large open space where they can run freely, play with toys and interact with other dogs. The area is fully secured and regularly cleaned to maintain a safe and healthy environment for every pet staying at Loving Homes.",
    
    // Packages page
    "day_package": "Day Package",
    "day_desc": "walking 2 times a day , outdoor play, and exercise sessions,digging holes in the sand and an outdoor play area .",
    "classic_package": "Classic Package",
    "classic_desc": "walking 3 times a day or 3 Exercises , Indoor playpen , relaxing place , trimming sessions",
    "premium_package": "Premium Package",
    "premium_desc": "Four daily activities or walking 4 times daily, private grass space, and daily pictures or update on the dog , and we offer treats As agreed with the pet owner.",
    "custom_package": "Custom Package",
    "custom_desc": "Tailored activities and care to meet special requirements and feel free to contact us for giving the details.",
    
    // Reservations page
    "reservation_title": "Make a Reservation",
    "owner_name": "Owner Name",
    "owner_placeholder": "Enter your name",
    "dog_name": "Dog Name",
    "dog_placeholder": "Enter dog name",
    "phone_number": "Phone Number",
    "phone_placeholder": "Enter phone number",
    "choose_package": "Choose Package",
    "days_label": "Number of Days",
    "start_date": "Start Date",
    "reserve_btn": "Reserve Now",
    
    // Contact page
    "contact_title": "Welcome to Loving Homes! Contact us for more information about our services and packages.",
    "contact_subtitle": "Contact us for more informations",
    "address": "📍 Address",
    "address_detail": "21 Pet Street, Hong Kong",
    "contact_label": "Contact",
    "phone": "+852 1234 5678",
    "email": "info@lovinghomes.hk",
    
    // Settings page labels
    "dark_mode": "🌙 Dark Mode",
    "text_size": "🔎 Text Size",
    "language": "🌍 Language (ENG/AR)",
    "high_contrast": "🎨 High Contrast",
    // Settings buttons
    "off": "OFF",
    "on": "ON",
    "medium": "MEDIUM",
    "large": "LARGE",
    "eng": "ENG",
    "ar": "AR"
  },
  ar: {
    // Navigation Arabic
    "nav_home": "الرئيسية",
    "nav_facilities": "المرافق", 
    "nav_packages": "الباقات",
    "nav_reservations": "الحجوزات",
    "nav_settings": "الإعدادات",
    "nav_contact": "اتصل بنا",
    
    // Index Arabic
    "index_welcome_title": "مرحباً بكم في Loving Homes",
    "index_welcome_p1": "مرحباً بكم في Loving Homes، فندق الكلاب الرئيسي في هونغ كونغ. هدفنا تقديم بيئة آمنة ومريحة وممتعة للكلاب بينما أصحابها بعيدون. نفهم أن الحيوانات الأليفة جزء من العائلة، ولهذا نعامل كل كلب يبيت معنا بعناية وصبر واهتمام.",
    "index_welcome_p2": "في Loving Homes، نركز على خلق بيئة يشعر فيها الكلاب بالاسترخاء والسعادة. موظفونا المدربون يشرفون على جميع الأنشطة ويضمنون حصول كل كلب على التمارين والراحة والعناية اللازمة طوال إقامته.",
    "index_services_title": "خدماتنا",
    "index_services_intro": "نقدم مجموعة واسعة من الخدمات المصممة للحفاظ على نشاط الكلاب وصحتها وترفيهها. بعض الخدمات الرئيسية التي نقدمها تشمل:",
    "index_service_1": "مناطق نوم مريحة مصممة لأحجام مختلفة من الكلاب",
    "index_service_2": "مشيات خارجية يومية ولعب مشرف",
    "index_service_3": "خدمات العناية المهنية بما في ذلك الغسيل والتقليم",
    "index_service_4": "جدول غذائي صحي يعتمد على احتياجات كل كلب",
    "index_service_5": "إشراف على مدار 24/7 من قبل موظفين مدربين",
    "index_facilities_title": "المرافق الحديثة",
    "index_facilities_desc": "مرافقنا مصممة لتوفير مساحة كافية للكلاب للتحرك بحرية والاستمتاع بإقامته. نقدم مناطق داخلية وخارجية حيث تستطيع الكلاب الاسترخاء واللعب والتواصل بأمان. كل منطقة يتم تنظيفها وصيانتها بانتظام لضمان أعلى مستوى من النظافة والراحة.",
    "index_packages_title": "الباقات المرنة",
    "index_packages_desc": "كل كلب له احتياجات مختلفة، لهذا نقدم عدة باقات يمكن للأصحاب اختيارها. سواء كان كلبك بحاجة لإقامة قصيرة، يوم كامل من الأنشطة، أو خدمات عناية، باقاتنا مصممة لتقديم أفضل تجربة للحيوانات الأليفة.",
    "index_belief_p": "في Loving Homes، نؤمن أن كلب سعيد يعني صاحب سعيد. فريقنا يعمل بجد لضمان حصول كل كلب على العناية والاهتمام والحب الذي يستحقه.",
    
    // Facilities Arabic
    "grooming_spa": "سبا العناية",
    "grooming_desc": "عناية احترافية ودلال للحفاظ على مظهر كلبك الأفضل.",
    "grooming_extra": "يقدم سبا العناية خدمات الغسيل والتمشيط والتقليم ورعاية الأظافر بواسطة موظفين مدربين. نضمن حصول كل كلب على رعاية لطيفة واهتمام حتى يشعر بالراحة أثناء عملية العناية.",
    "forest_walks": "نزهات الغابة",
    "forest_desc": "اصطحب كلبك في نزهات مناظر خلال مسارات غابات آمنة ومشرفة.",
    "forest_extra": "نزهاتنا اليومية في الغابة تتيح للكلاب استكشاف الطبيعة وتمرين عضلاتها والاستمتاع بالهواء النقي. كل نزهة تشرف عليها أعضاء طاقم ذوي خبرة لضمان بقاء جميع الكلاب آمنة أثناء الاستمتاع.",
    "grass_area": "منطقة عشب خاصة",
    "grass_desc": "مساحة خارجية واسعة وآمنة للعب والتمرين.",
    "grass_extra": "توفر منطقة العشب الخاصة مساحة مفتوحة كبيرة يمكن للكلاب الركض بحرية فيها واللعب بالألعاب والتفاعل مع كلاب أخرى. المنطقة مؤمنة تماماً ويتم تنظيفها بانتظام للحفاظ على بيئة آمنة وصحية لكل حيوان أليف يقيم في Loving Homes.",
    
    // Packages Arabic
    "day_package": "الباقة اليومية",
    "day_desc": "مشي مرتين يومياً ، لعب خارجي، وجلسات تمارين،حفر حفر في الرمل ومنطقة لعب خارجية .",
    "classic_package": "الباقة الكلاسيكية",
    "classic_desc": "مشي 3 مرات يومياً أو 3 تمارين ، حظيرة لعب داخلية ، مكان استرخاء ، جلسات تقليم",
    "premium_package": "الباقة المميزة",
    "premium_desc": "أربع أنشطة يومية أو مشي 4 مرات يومياً، مساحة عشب خاصة، وصور يومية أو تحديث عن الكلب ، ونقدم الحلويات حسب اتفاق مع صاحب الحيوان الأليف.",
    "custom_package": "الباقة المخصصة",
    "custom_desc": "أنشطة ورعاية مصممة خصيصاً لتلبية المتطلبات الخاصة ولا تتردد في التواصل معنا لتقديم التفاصيل.",
    
    // Reservations Arabic
    "reservation_title": "إحجز الآن",
    "owner_name": "اسم المالك",
    "owner_placeholder": "أدخل اسمك",
    "dog_name": "اسم الكلب",
    "dog_placeholder": "أدخل اسم الكلب",
    "phone_number": "رقم الهاتف",
    "phone_placeholder": "أدخل رقم الهاتف",
    "choose_package": "اختر الباقة",
    "days_label": "عدد الأيام",
    "start_date": "تاريخ البدء",
    "reserve_btn": "احجز الآن",
    
    // Contact Arabic
    "contact_title": "مرحباً بكم في Loving Homes! اتصل بنا لمزيد من المعلومات عن خدماتنا وباقاتنا.",
    "contact_subtitle": "اتصل بنا للمزيد من المعلومات",
    "address": "📍 العنوان",
    "address_detail": "21 شارع البيطرة، هونغ كونغ",
    "contact_label": "اتصال",
    "phone": "+852 1234 5678",
    "email": "info@lovinghomes.hk",
    
    // Settings Arabic
    "dark_mode": "🌙 الوضع الداكن",
    "text_size": "🔎 حجم النص",
    "language": "🌍 اللغة (ENG/AR)",
    "high_contrast": "🎨 تباين عالي",
    "off": "إيقاف",
    "on": "تشغيل",
    "medium": "متوسط",
    "large": "كبير",
    "eng": "ENG",
    "ar": "AR"
  }
};

function applyTranslations(lang) {
  // Apply translation for current language
  const t = translations[lang] || translations.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.textContent = t[key];
    }
  });
  // Set RTL for Arabic
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  if (lang === 'ar') {
    document.body.classList.add('rtl');
  } else {
    document.body.classList.remove('rtl');
  }
}

// ===== DARK MODE FUNCTIONS =====
function enableDarkMode(){
  // Turn on dark mode styling
  document.body.style.backgroundColor="#121212";
  document.body.style.color="white";
  document.querySelectorAll("a").forEach(a=>a.style.color="#9ad0ff");
}
function disableDarkMode(){
  // Turn off dark mode - back to normal
  document.body.style.backgroundColor="white";
  document.body.style.color="black";
  document.querySelectorAll("a").forEach(a=>a.style.color="black");
}
function toggleDarkMode(){
  // Toggle dark mode on/off and save to storage
  if(localStorage.getItem("darkMode")==="on"){
    localStorage.setItem("darkMode","off");
    disableDarkMode();
  }else{
    localStorage.setItem("darkMode","on");
    enableDarkMode();
  }
  updateDarkModeBtn();
}
function updateDarkModeBtn(){
  // Update dark mode button text
  const darkModeBtn = document.getElementById('darkModeBtn')
  if(darkModeBtn) darkModeBtn.innerText = (localStorage.getItem("darkMode")==="on") ? "ON" : "OFF";
}

// ===== HIGH CONTRAST FUNCTIONS =====
function enableContrast(){
  // Enable high contrast mode
  document.body.style.backgroundColor="black";
  document.body.style.color="yellow";
  document.querySelectorAll("a").forEach(a=>a.style.color="cyan");
}
function disableContrast(){
  // Disable high contrast
  document.body.style.backgroundColor="white";
  document.body.style.color="black";
  document.querySelectorAll("a").forEach(a=>a.style.color="black");
}
function toggleContrast(){
  // Toggle high contrast on/off
  if(localStorage.getItem("contrast")==="on"){
    localStorage.setItem("contrast","off");
    disableContrast();
  }else{
    localStorage.setItem("contrast","on");
    enableContrast();
  }
  updateContrastBtn();
}
function updateContrastBtn(){
  // Update contrast button text
  const contrastBtn = document.getElementById('contrastBtn')
  if(contrastBtn) contrastBtn.innerText = (localStorage.getItem("contrast")==="on") ? "ON" : "OFF";
}

// ===== TEXT SIZE FUNCTIONS =====
function toggleTextSize(){
  // Toggle between medium and large text - smaller sizes
  if(localStorage.getItem("textSize")==="1.4em"){
    localStorage.setItem("textSize","1em");
    document.body.style.fontSize="1em";
  }else{
    localStorage.setItem("textSize","1.4em");
    document.body.style.fontSize="1.4em";
  }
  updateTextSizeBtn();
}
function updateTextSizeBtn(){
  // Update text size button text
  const textSizeBtn = document.getElementById('textSizeBtn')
  if(textSizeBtn) textSizeBtn.innerText = (localStorage.getItem("textSize")==="1.4em") ? "LARGE" : "MEDIUM";
}

// ===== LANGUAGE FUNCTIONS =====
function toggleLanguage(){
  // Toggle between English and Arabic
  const currentLang = localStorage.getItem("lang") || "en";
  let newLang = currentLang === "en" ? "ar" : "en";
  localStorage.setItem("lang", newLang);
  applyTranslations(newLang);
  updateLangBtn();
}
function updateLangBtn(){
  // Update language button text
  const langBtn = document.getElementById("langBtn")
  if(langBtn) {
    const lang = localStorage.getItem("lang") || "en";
    langBtn.innerText = lang === "ar" ? "AR" : "ENG";
  }
}

// ===== MAIN PAGE LOAD =====
window.addEventListener('load', function(){
  // Load saved settings when page loads
  const darkMode = localStorage.getItem("darkMode");
  const contrast = localStorage.getItem("contrast");
  const textSize = localStorage.getItem("textSize");
  let lang = localStorage.getItem("lang") || "en";
  
  // Apply language first
  applyTranslations(lang);
  
  // Apply dark mode
  if(darkMode === "on") enableDarkMode();
  
  // Apply contrast
  if(contrast === "on") enableContrast();
  
  // Apply text size
  if(textSize) {
    document.body.style.fontSize = textSize;
  }

  // Update all buttons
  updateDarkModeBtn();
  updateContrastBtn();
  updateTextSizeBtn();
  updateLangBtn();
});

// ===== ATTACH CLICK EVENTS =====
// Dark mode button click
const darkModeBtn = document.getElementById('darkModeBtn');
if(darkModeBtn) {
  darkModeBtn.onclick = toggleDarkMode;
}

// Contrast button click  
const contrastBtn = document.getElementById('contrastBtn');
if(contrastBtn) {
  contrastBtn.onclick = toggleContrast;
}

// Text size button click
const textSizeBtn = document.getElementById('textSizeBtn');
if(textSizeBtn) {
  textSizeBtn.onclick = toggleTextSize;
}

// Language button click
const langBtn = document.getElementById("langBtn");
if(langBtn) {
  langBtn.onclick = toggleLanguage;
}

// This script works on all pages - settings.html + all other pages load this script

