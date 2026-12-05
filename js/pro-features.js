// AIMS Pro Enterprise Features: Notice Ticker, E-Library, Live Schedule, Doubt Forum, Student Dashboard & Owner CMS

const defaultNotices = [
  "🔥 ২০২৬ সেশনের ভর্তি চলছে: Class 1-12, JEE/NEET, B.Sc/M.Sc/Ph.D ও AI স্কিল কোর্সে ৫০% স্কলারশিপ!",
  "📢 প্রতি রবিবার সকাল ১০টায় AIMS National Talent Hunt Online Exam — বিজয়ীদের জন্য ফ্রি কোর্স ও সার্টিফিকেট!",
  "🎥 নতুন ব্যাচ শুরু: Artificial Intelligence, Data Science & Spoken English Mastery (Live + Recorded)"
];

const defaultLibrary = [
  { title: "Higher Engineering & B.Sc Calculus Complete Formula Book", cat: "Mathematics", level: "B.Sc / JEE", link: "#library" },
  { title: "Quantum Mechanics & Classical Physics Notes (PDF)", cat: "Physics", level: "M.Sc / Ph.D", link: "#library" },
  { title: "Python, Machine Learning & AI Practical Handbook", cat: "Computer & AI", level: "Skill Hub", link: "#library" },
  { title: "Class 9-12 All Science & Math Chapterwise Mindmaps", cat: "School Board", level: "Class 9-12", link: "#library" }
];

const defaultSchedule = [
  { time: "সকাল ১০:০০", subject: "Advanced Calculus & Differential Equations", teacher: "Abhijit Sir", batch: "B.Sc / JEE", status: "LIVE NOW" },
  { time: "বিকাল ৪:৩০", subject: "Artificial Intelligence & Python Bootcamp", teacher: "Tech Faculty", batch: "Skill Hub", status: "UPCOMING" },
  { time: "রাত ৮:০০", subject: "Organic Chemistry & Physics Problem Solving", teacher: "Science Dept.", batch: "Class 11-12 / NEET", status: "UPCOMING" }
];

function renderProSections() {
  // 1. Notice Ticker
  const ticker = document.getElementById("aimsNoticeTicker");
  if (ticker) {
    const customNotice = localStorage.getItem("aims_custom_notice");
    const list = customNotice ? [customNotice, ...defaultNotices] : defaultNotices;
    ticker.innerHTML = `<marquee behavior="scroll" direction="left" scrollamount="5" style="color:#fbbf24; font-weight:600; font-size:13px;">${list.join(" &nbsp;&nbsp;✦&nbsp;&nbsp; ")}</marquee>`;
  }

  // 2. Live Class Routine
  const schedBox = document.getElementById("liveScheduleGrid");
  if (schedBox) {
    schedBox.innerHTML = defaultSchedule.map(s => `
      <div style="background:#050814; border:1px solid #1e293b; border-radius:12px; padding:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <span style="font-size:11px; background:rgba(56,189,248,0.15); color:#38bdf8; padding:3px 8px; border-radius:6px; font-weight:700;">⏰ ${s.time} • ${s.batch}</span>
          <h4 style="color:#fff; margin:6px 0 2px; font-size:15px;">${s.subject}</h4>
          <p style="font-size:12px; color:#94a3b8; margin:0;">শিক্ষক: ${s.teacher}</p>
        </div>
        <a href="#classroom" class="btn btn-primary" style="padding:7px 14px; font-size:12px; text-decoration:none;">${s.status === "LIVE NOW" ? "🔴 জয়েন লাইভ" : "রিমাইন্ডার সেট"}</a>
      </div>
    `).join("");
  }

  // 3. E-Library Vault
  const libBox = document.getElementById("eLibraryGrid");
  if (libBox) {
    const extraBooks = JSON.parse(localStorage.getItem("aims_extra_books") || "[]");
    const allBooks = [...extraBooks, ...defaultLibrary];
    libBox.innerHTML = allBooks.map(b => `
      <div class="card" style="background:rgba(15,23,42,0.85); border:1px solid #334155; padding:16px; border-radius:14px;">
        <span style="font-size:11px; color:#34d399; font-weight:700;">📚 ${b.cat} | ${b.level}</span>
        <h4 style="color:#fff; margin:8px 0; font-size:15px;">${b.title}</h4>
        <button class="btn btn-glass" style="font-size:12px; padding:6px 12px;" onclick="alert('📖 ${b.title} — ডিজিটাল PDF রিডার ওপেন হচ্ছে...')">PDF পড়ুন / ডাউনলোড</button>
      </div>
    `).join("");
  }

  // 4. Doubt Community Board
  renderDoubts();
}

function postDoubt() {
  const name = document.getElementById("doubtStudentName").value.trim() || "Student";
  const q = document.getElementById("doubtQuestionInput").value.trim();
  if (!q) return alert("আপনার প্রশ্নটি লিখুন!");
  const doubts = JSON.parse(localStorage.getItem("aims_doubts") || "[]");
  doubts.unshift({ name, q, reply: "AIMS ফ্যাকাল্টি টিম শীঘ্রই উত্তর দিচ্ছে...", time: new Date().toLocaleTimeString() });
  localStorage.setItem("aims_doubts", JSON.stringify(doubts));
  document.getElementById("doubtQuestionInput").value = "";
  renderDoubts();
}

function renderDoubts() {
  const listEl = document.getElementById("doubtList");
  if (!listEl) return;
  const doubts = JSON.parse(localStorage.getItem("aims_doubts") || "[]");
  const sample = [
    { name: "রাহুল সেন (Class 12)", q: "Integration by parts-এর ক্ষেত্রে ILATE নিয়ম কখন ব্যবহার করব?", reply: "Abhijit Sir: যখন দুটি ভিন্ন ফাংশনের গুণফল থাকে (যেমন x·e^x বা x·sin x), তখন ILATE ক্রম অনুযায়ী প্রথম ফাংশন নির্বাচন করবে।", time: "আজ" }
  ];
  const all = [...doubts, ...sample];
  listEl.innerHTML = all.map(d => `
    <div style="background:#050814; border-left:3px solid #38bdf8; padding:12px; border-radius:8px; margin-bottom:10px;">
      <div style="font-size:12px; color:#94a3b8;">🙋‍♂️ <b>${d.name}</b> • ${d.time}</div>
      <p style="color:#fff; font-size:14px; margin:4px 0 6px;">${d.q}</p>
      <div style="font-size:13px; color:#34d399; background:rgba(52,211,153,0.08); padding:6px 10px; border-radius:6px;">✅ ${d.reply}</div>
    </div>
  `).join("");
}

function studentLoginPortal() {
  const sName = document.getElementById("portalStudentName").value.trim();
  const sCourse = document.getElementById("portalStudentCourse").value;
  if (!sName) return alert("আপনার নাম লিখুন!");
  document.getElementById("studentDashboardView").innerHTML = `
    <div style="background:linear-gradient(135deg, rgba(56,189,248,0.15), rgba(168,85,247,0.15)); border:1px solid #38bdf8; padding:16px; border-radius:12px; margin-top:12px;">
      <h4 style="color:#fff; margin-bottom:6px;">👋 স্বাগতম, ${sName}!</h4>
      <p style="font-size:13px; color:#cbd5e1; margin-bottom:8px;">এনরোল করা কোর্স: <b>${sCourse}</b> | স্টুডেন্ট আইডি: <b>AIMS-2026-${Math.floor(1000+Math.random()*9000)}</b></p>
      <div style="background:#0f172a; border-radius:8px; height:10px; overflow:hidden; margin-bottom:6px;">
        <div style="width:68%; background:#34d399; height:100%;"></div>
      </div>
      <span style="font-size:12px; color:#34d399;">কোর্স প্রোগ্রেস: ৬৮% সম্পন্ন • অ্যাটেনডেন্স: ৯৪%</span>
    </div>
  `;
}

// Owner CMS Actions
function publishCustomNotice() {
  const txt = document.getElementById("ownerNoticeInput").value.trim();
  if (!txt) return alert("নোটিশ লিখুন!");
  localStorage.setItem("aims_custom_notice", "🚨 জরুরি বিজ্ঞপ্তি: " + txt);
  if (window.saveGlobalSettingsCloud) window.saveGlobalSettingsCloud({ latestNotice: txt });
  renderProSections();
  alert("নতুন নোটিশ লাইভ ব্যানারে যুক্ত হয়েছে!");
}

function addNewLibraryBook() {
  const title = document.getElementById("newBookTitle").value.trim();
  const cat = document.getElementById("newBookCat").value.trim() || "General";
  const level = document.getElementById("newBookLevel").value.trim() || "All Levels";
  if (!title) return alert("বই বা নোটের নাম লিখুন!");
  const extra = JSON.parse(localStorage.getItem("aims_extra_books") || "[]");
  extra.unshift({ title, cat, level, link: "#library" });
  localStorage.setItem("aims_extra_books", JSON.stringify(extra));
  renderProSections();
  alert("নতুন PDF বই/নোট ই-লাইব্রেরিতে যুক্ত হয়েছে!");
}

window.addEventListener("DOMContentLoaded", renderProSections);
