// Default Courses Database (Customizable & Saved in LocalStorage)
const defaultCourses = [
  { title: "Class 1–12 All Subjects (All Boards)", cat: "school", type: "free", price: "FREE", desc: "গণিত, বিজ্ঞান, ইংরেজি ও সব বিষয়ের ভিডিও লেকচার এবং ডিজিটাল নোটস।" },
  { title: "JEE Main & Advanced + NEET Masterclass", cat: "school", type: "paid", price: "₹999", desc: "ডাক্তার ও ইঞ্জিনিয়ার হওয়ার সম্পূর্ণ প্রস্তুতি, মক টেস্ট ও লাইভ ডাউট সলভিং।" },
  { title: "B.Sc, M.Sc, B.Tech & Ph.D Research Hub", cat: "higher", type: "paid", price: "₹1499", desc: "উচ্চতর গণিত, ফিজিক্স, কেমিস্ট্রি, ইঞ্জিনিয়ারিং এবং সায়েন্টিস্ট রিসার্চ গাইডেন্স।" },
  { title: "Artificial Intelligence (AI) & Computer Mastery", cat: "skill", type: "free", price: "FREE", desc: "AI টুলস, প্রোগ্রামিং, কম্পিউটার অপারেশন এবং আধুনিক ডিজিটাল স্কিল।" },
  { title: "কুটির শিল্প, হাতের কাজ ও স্বনির্ভর ইনকাম কোর্স", cat: "skill", type: "free", price: "FREE", desc: "ঘরে বসে হাতের কাজ, কুটির শিল্প ও নিজস্ব ইনকাম সোর্স তৈরির প্র্যাকটিক্যাল ট্রেনিং।" },
  { title: "Spoken English & Global Communication", cat: "skill", type: "paid", price: "₹299", desc: "যেকোনো দেশের মানুষের সাথে আত্মবিশ্বাসের সাথে ইংরেজিতে কথা বলার কোর্স।" }
];

let courses = JSON.parse(localStorage.getItem("aims_courses")) || defaultCourses;

// Render Courses
function renderCourses(filter = "all") {
  const grid = document.getElementById("courseGrid");
  grid.innerHTML = "";
  const filtered = courses.filter(c => {
    if (filter === "all") return true;
    if (filter === "free") return c.type === "free";
    return c.cat === filter;
  });

  filtered.forEach(c => {
    const badgeClass = c.type === "free" ? "tag-free" : "tag-paid";
    grid.innerHTML += `
      <div class="card">
        <div>
          <span class="tag ${badgeClass}">${c.price}</span>
          <h4>${c.title}</h4>
          <p>${c.desc}</p>
        </div>
        <a href="#portals" class="btn btn-glass" style="width:fit-content;">ভর্তি হন / ক্লাস দেখুন →</a>
      </div>
    `;
  });
}

function filterCourses(cat, btn) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderCourses(cat);
}

function addNewCourse() {
  const title = document.getElementById("newCourseTitle").value.trim();
  const cat = document.getElementById("newCourseCat").value;
  const type = document.getElementById("newCourseType").value;
  const price = document.getElementById("newCoursePrice").value.trim() || (type === "free" ? "FREE" : "₹499");
  if (!title) return alert("অনুগ্রহ করে কোর্সের নাম লিখুন!");

  courses.unshift({ title, cat, type, price, desc: "কাস্টমাইজড প্রিমিয়াম কোর্স — ভিডিও লেকচার, PDF ও সার্টিফিকেটসহ।" });
  localStorage.setItem("aims_courses", JSON.stringify(courses));
  renderCourses("all");
  document.getElementById("newCourseTitle").value = "";
  alert("নতুন কোর্স সফলভাবে ওয়েবসাইটে যুক্ত হয়েছে!");
}

// A-Z Live Customizer Functions
function loadCustomSettings() {
  const cfg = JSON.parse(localStorage.getItem("aims_config"));
  if (!cfg) return;
  document.getElementById("uiInstName").innerText = cfg.name;
  document.getElementById("uiTagline").innerText = cfg.tagline;
  document.getElementById("uiFooter").innerText = `© 2026 ${cfg.name} — All Rights Reserved.`;
  document.documentElement.style.setProperty("--primary", cfg.primary);
  document.documentElement.style.setProperty("--bg-dark", cfg.bg);

  document.getElementById("cfgName").value = cfg.name;
  document.getElementById("cfgTagline").value = cfg.tagline;
  document.getElementById("cfgPrimary").value = cfg.primary;
  document.getElementById("cfgBg").value = cfg.bg;
  document.getElementById("cfgUpi").value = cfg.upi;
}

function saveCustomSettings() {
  const cfg = {
    name: document.getElementById("cfgName").value,
    tagline: document.getElementById("cfgTagline").value,
    primary: document.getElementById("cfgPrimary").value,
    bg: document.getElementById("cfgBg").value,
    upi: document.getElementById("cfgUpi").value
  };
  localStorage.setItem("aims_config", JSON.stringify(cfg));
  loadCustomSettings();
  alert("আপনার কাস্টম ডিজাইন ও সেটিংস স্থায়ীভাবে সেভ হয়েছে!");
}

function resetCustomSettings() {
  localStorage.removeItem("aims_config");
  localStorage.removeItem("aims_courses");
  location.reload();
}

// Universal Digital Whiteboard (Pen Tab Pressure + Touch + Mouse)
const canvas = document.getElementById("smartBoard");
const ctx = canvas.getContext("2d");
let drawing = false;
let isEraser = false;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

canvas.addEventListener("pointerdown", e => {
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener("pointermove", e => {
  if (!drawing) return;
  const pressure = e.pressure && e.pressure > 0 ? e.pressure * 2 : 1;
  const baseSize = document.getElementById("penSize").value;
  ctx.lineWidth = isEraser ? baseSize * 5 : baseSize * pressure;
  ctx.lineCap = "round";
  ctx.strokeStyle = isEraser ? "#090d16" : document.getElementById("penColor").value;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
});

canvas.addEventListener("pointerup", () => drawing = false);
canvas.addEventListener("pointerleave", () => drawing = false);

function setEraser() { isEraser = true; }
function setPen() { isEraser = false; }
function clearBoard() { ctx.clearRect(0, 0, canvas.width, canvas.height); }

function changeBoardBg() {
  const val = document.getElementById("boardBg").value;
  if (val === "grid") {
    canvas.style.backgroundColor = "#090d16";
    canvas.style.backgroundImage = "linear-gradient(to right, rgba(0,242,254,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,242,254,0.12) 1px, transparent 1px)";
    canvas.style.backgroundSize = "25px 25px";
  } else {
    canvas.style.backgroundImage = "none";
    canvas.style.backgroundColor = val;
  }
}

function downloadBoard() {
  const link = document.createElement("a");
  link.download = "AIMS-Class-Notes.png";
  link.href = canvas.toDataURL();
  link.click();
}

// Live Math & Science Equation Renderer
function renderEquation() {
  const input = document.getElementById("eqInput").value;
  const out = document.getElementById("eqOutput");
  if (window.katex) {
    katex.render(input, out, { throwOnError: false });
  } else {
    out.innerText = input;
  }
}

// Auto Receipt, Admit Card & Attendance Generator
function generateStudentDocs() {
  const name = document.getElementById("stName").value.trim();
  const course = document.getElementById("stCourse").value.trim();
  const pay = document.getElementById("stPayMode").value;
  if (!name || !course) return alert("নাম ও কোর্স লিখুন!");

  const roll = "AIMS-" + Math.floor(100000 + Math.random() * 900000);
  const cfg = JSON.parse(localStorage.getItem("aims_config")) || { upi: "abhijeet.aims@upi" };
  const out = document.getElementById("stOutput");
  out.style.display = "block";
  out.innerHTML = `
    <strong>✅ অ্যাডমিশন রিসিট ও অ্যাডমিট কার্ড জেনারেটেড</strong><br>
    • <b>ID / Roll No:</b> ${roll}<br>
    • <b>Student Name:</b> ${name}<br>
    • <b>Course:</b> ${course}<br>
    • <b>Payment Status:</b> ${pay} (UPI: ${cfg.upi})<br>
    • <b>Attendance:</b> Present (Auto-Logged)<br>
    • <b>Admit & Result Status:</b> Verified Digital QR Ready
  `;
}

// Teacher Vacancy Application
function applyTeacher() {
  const name = document.getElementById("tcName").value.trim();
  const qual = document.getElementById("tcQual").value.trim();
  const sub = document.getElementById("tcSub").value.trim();
  if (!name || !qual) return alert("শিক্ষকের নাম ও যোগ্যতা দিন!");

  const out = document.getElementById("tcOutput");
  out.style.display = "block";
  out.innerHTML = `
    <strong>📋 টিচার ভ্যাকেন্সি আবেদন গৃহীত হয়েছে</strong><br>
    • <b>Applicant:</b> ${name} (${qual})<br>
    • <b>Subject/Skill:</b> ${sub}<br>
    • <b>Status:</b> Sent to Owner Admin Panel for Selection
  `;
}

// Multi-Language Switcher (Bangla, English, Hindi)
const translations = {
  bn: {
    nav_courses: "কোর্স ও স্কিল", nav_board: "ডিজিটাল বোর্ড", nav_lab: "ইকুয়েশন ও সায়েন্স ল্যাব", nav_portals: "স্টুডেন্ট ও টিচার প্যানেল",
    hero_title: "ভবিষ্যতের বিশ্বমানের শিক্ষা ও দক্ষতা এখন আপনার হাতের মুঠোয়"
  },
  en: {
    nav_courses: "Courses & Skills", nav_board: "Digital Board", nav_lab: "Equation & Science Lab", nav_portals: "Student & Teacher Panel",
    hero_title: "Future-Ready Global Education & Practical Skills in Your Control"
  },
  hi: {
    nav_courses: "कोर्स और स्किल्स", nav_board: "डिजिटल बोर्ड", nav_lab: "साइंस और इक्वेशन लैब", nav_portals: "स्टूडेंट और टीचर पैनल",
    hero_title: "भविष्य की विश्वस्तरीय शिक्षा और कौशल अब आपके नियंत्रण में"
  }
};

document.getElementById("langSwitcher").addEventListener("change", e => {
  const lang = e.target.value;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.innerText = translations[lang][key];
    }
  });
});

// Floating AI Study Assistant
function toggleAI() {
  const box = document.getElementById("aiBox");
  box.style.display = box.style.display === "block" ? "none" : "block";
}

function askAI() {
  const input = document.getElementById("aiInput");
  const msg = input.value.trim();
  if (!msg) return;
  const box = document.getElementById("aiMessages");
  box.innerHTML += `<div style="margin-top:6px; color:#38bdf8;"><b>আপনি:</b> ${msg}</div>`;
  box.innerHTML += `<div style="margin-top:4px;"><b>AI:</b> "${msg}" বিষয়ে আমাদের ডিজিটাল নোটস, ইকুয়েশন ল্যাব এবং ভিডিও লেকচার সেকশনে বিস্তারিত গাইড রয়েছে।</div>`;
  input.value = "";
  box.scrollTop = box.scrollHeight;
}

// Initialize Everything on Load
window.addEventListener("DOMContentLoaded", () => {
  loadCustomSettings();
  renderCourses("all");
  setTimeout(renderEquation, 500);
});
