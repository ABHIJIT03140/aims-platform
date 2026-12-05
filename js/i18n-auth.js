const aimsTranslations = {
  en: {
    badge: "AIMS ACADEMIC & RESEARCH ECOSYSTEM",
    title: "ABHIJEET INSTITUTE OF MATHEMATICS & SCIENCE",
    sub: "Select your preferred system language and designated portal to proceed",
    stuTitle: "Student Portal",
    stuDesc: "Explore open demo lectures, curated study notes, and enroll in structured courses with your verified Student ID.",
    stuBtn: "Access Student Portal",
    teachTitle: "Faculty & Assistant Teacher Portal",
    teachDesc: "Dedicated workspace for live instruction, digital whiteboard sessions, lecture uploads, and student attendance.",
    teachBtn: "Access Faculty Portal",
    backGateway: "Return to Main Gateway",
    verifyHeading: "Gmail Verification Required",
    verifySub: "Verify your Gmail address to generate your official Digital ID and unlock full access.",
    sendOtpBtn: "Send Verification Code",
    otpPlaceholder: "Enter 6-Digit Code",
    verifyEnterBtn: "Verify & Generate ID",
    namePlaceholder: "Full Name",
    emailPlaceholder: "Gmail Address (example@gmail.com)"
  },
  bn: {
    badge: "AIMS একাডেমিক ও রিসার্চ ইকোসিস্টেম",
    title: "ABHIJEET INSTITUTE OF MATHEMATICS & SCIENCE",
    sub: "আপনার পছন্দের ভাষা এবং নির্ধারিত পোর্টাল নির্বাচন করে প্রবেশ করুন",
    stuTitle: "স্টুডেন্ট প্যানেল",
    stuDesc: "লগইন ছাড়াই উন্মুক্ত ডেমো ক্লাস ও স্টাডি নোটস দেখুন এবং Gmail ভেরিফিকেশনের মাধ্যমে পূর্ণাঙ্গ কোর্সে যুক্ত হোন।",
    stuBtn: "স্টুডেন্ট প্যানেলে প্রবেশ করুন",
    teachTitle: "টিচার ও ফ্যাকাল্টি প্যানেল",
    teachDesc: "অ্যাসিস্ট্যান্ট টিচারদের জন্য লাইভ ডিজিটাল বোর্ড, লেকচার আপলোড এবং শিক্ষার্থী উপস্থিতি পরিচালনার কর্মক্ষেত্র।",
    teachBtn: "টিচার প্যানেলে প্রবেশ করুন",
    backGateway: "মূল পোর্টালে ফিরে যান",
    verifyHeading: "Gmail ভেরিফিকেশন আবশ্যক",
    verifySub: "আপনার অফিশিয়াল ডিজিটাল আইডি তৈরি করতে এবং পূর্ণাঙ্গ কোর্স আনলক করতে Gmail ভেরিফাই করুন।",
    sendOtpBtn: "ভেরিফিকেশন কোড পাঠান",
    otpPlaceholder: "৬-সংখ্যার কোড লিখুন",
    verifyEnterBtn: "ভেরিফাই ও আইডি তৈরি করুন",
    namePlaceholder: "শিক্ষার্থীর পূর্ণ নাম",
    emailPlaceholder: "Gmail ঠিকানা (example@gmail.com)"
  },
  hi: {
    badge: "AIMS शैक्षणिक एवं अनुसंधान पारिस्थितिकी तंत्र",
    title: "ABHIJEET INSTITUTE OF MATHEMATICS & SCIENCE",
    sub: "आगे बढ़ने के लिए अपनी पसंदीदा भाषा और निर्धारित पोर्टल चुनें",
    stuTitle: "स्टूडेंट पोर्टल",
    stuDesc: "बिना लॉगिन के डेमो लेक्चर और स्टडी नोट्स देखें, तथा Gmail सत्यापन के साथ पूर्ण पाठ्यक्रम में प्रवेश लें।",
    stuBtn: "स्टूडेंट पोर्टल में प्रवेश करें",
    teachTitle: "शिक्षक एवं फैकल्टी पोर्टल",
    teachDesc: "सहायक शिक्षकों के लिए लाइव डिजिटल बोर्ड, लेक्चर अपलोड और छात्र उपस्थिति प्रबंधन कार्यक्षेत्र।",
    teachBtn: "शिक्षक पोर्टल में प्रवेश करें",
    backGateway: "मुख्य पोर्टल पर वापस जाएं",
    verifyHeading: "Gmail सत्यापन आवश्यक है",
    verifySub: "अपना आधिकारिक डिजिटल आईडी बनाने और पूर्ण पाठ्यक्रम अनलॉक करने के लिए Gmail सत्यापित करें।",
    sendOtpBtn: "सत्यापन कोड भेजें",
    otpPlaceholder: "6-अंकों का कोड दर्ज करें",
    verifyEnterBtn: "सत्यापित करें और आईडी बनाएं",
    namePlaceholder: "पूरा नाम दर्ज करें",
    emailPlaceholder: "Gmail पता (example@gmail.com)"
  }
};

function getLang() { return localStorage.getItem("aims_lang") || "bn"; }
function setLang(lang) { localStorage.setItem("aims_lang", lang); applyLanguage(); }

function applyLanguage() {
  const lang = getLang();
  const t = aimsTranslations[lang] || aimsTranslations.bn;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (t[k]) el.innerText = t[k];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (t[k]) el.placeholder = t[k];
  });
  document.querySelectorAll(".lang-pill").forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.style.background = active ? "#e2e8f0" : "transparent";
    btn.style.color = active ? "#090d16" : "#94a3b8";
    btn.style.borderColor = active ? "#e2e8f0" : "#1e293b";
  });
}

function renderLangBar() {
  return `
    <div style="display:flex; justify-content:center; gap:8px; margin-bottom:28px;">
      <button class="lang-pill" data-lang="en" onclick="setLang('en')" style="border:1px solid #1e293b; padding:6px 16px; border-radius:6px; font-weight:600; font-size:12px; letter-spacing:0.5px; cursor:pointer; transition:0.2s;">English</button>
      <button class="lang-pill" data-lang="bn" onclick="setLang('bn')" style="border:1px solid #1e293b; padding:6px 16px; border-radius:6px; font-weight:600; font-size:12px; cursor:pointer; transition:0.2s;">বাংলা</button>
      <button class="lang-pill" data-lang="hi" onclick="setLang('hi')" style="border:1px solid #1e293b; padding:6px 16px; border-radius:6px; font-weight:600; font-size:12px; cursor:pointer; transition:0.2s;">हिन्दी</button>
    </div>
  `;
}

window.addEventListener("DOMContentLoaded", applyLanguage);
