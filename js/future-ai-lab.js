// AIMS FUTURE-TECH SUITE v4.0
let focusTimerInterval = null, focusSeconds = 1500, audioCtx = null, oscNode = null;

function openFutureSuitePage() {
  if (typeof navStack !== "undefined") navStack.push(openFutureSuitePage);
  const vp = document.getElementById("aimsAppViewport");
  if (!vp) return;
  const bc = typeof renderBreadcrumb === "function" ? renderBreadcrumb(["🚀 AIMS Future AI & Research Lab (v4.0)"]) : "";
  vp.innerHTML = bc + `
    <div style="background:linear-gradient(135deg,#0f172a,#311052);border:1px solid #c084fc66;border-radius:20px;padding:24px;margin-bottom:24px;">
      <span style="background:#c084fc33;color:#e879f9;padding:4px 12px;border-radius:20px;font-size:11px;font-weight:800;">⚡ NEXT-GEN 2026 FUTURE TECH</span>
      <h2 style="color:#fff;margin:10px 0 6px;">AIMS ফিউচার AI ল্যাব, সার্টিফিকেট স্টুডিও ও ফোকাস ইঞ্জিন</h2>
      <p style="color:#cbd5e1;font-size:14px;margin:0;">ভয়েস AI টিউটর, লাইভ কোড রানার, ইনস্ট্যান্ট সার্টিফিকেট এবং 432Hz ফোকাস সাউন্ড।</p>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:20px;margin-bottom:20px;">
      <div style="background:#0b1120;border:1px solid #38bdf844;border-radius:18px;padding:20px;">
        <h4 style="color:#38bdf8;margin:0 0 8px;">🎙️ AIMS ভয়েস AI টিউটর</h4>
        <div style="display:flex;gap:8px;margin-bottom:12px;">
          <button onclick="startVoiceQuestion()" class="btn btn-primary" style="font-size:12px;padding:8px 12px;">🎤 কথা বলুন</button>
          <input type="text" id="voicePromptInput" placeholder="প্রশ্ন লিখুন..." style="flex:1;background:#050814;border:1px solid #334155;color:#fff;padding:8px;border-radius:8px;font-size:12px;" />
          <button onclick="processFutureAI()" class="btn btn-glass" style="font-size:12px;padding:8px 12px;">উত্তর</button>
        </div>
        <div id="futureVoiceOutput" style="background:#050814;border-left:3px solid #38bdf8;padding:12px;border-radius:8px;font-size:13px;color:#e2e8f0;">নিউটন, ক্যালকুলাস বা পাইথন নিয়ে প্রশ্ন করুন!</div>
      </div>
      <div style="background:#0b1120;border:1px solid #34d39944;border-radius:18px;padding:20px;">
        <h4 style="color:#34d399;margin:0 0 8px;">🧠 ডিপ ফোকাস টাইমার ও 432Hz সাউন্ড</h4>
        <div style="text-align:center;background:#050814;padding:14px;border-radius:12px;border:1px solid #1e293b;margin-bottom:12px;">
          <div id="focusTimerDisplay" style="font-size:34px;font-weight:900;color:#34d399;font-family:monospace;">25:00</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
          <button onclick="toggleFocusTimer()" id="focusBtn" class="btn btn-primary" style="font-size:12px;padding:7px 14px;">▶ শুরু</button>
          <button onclick="resetFocusTimer()" class="btn btn-glass" style="font-size:12px;padding:7px 12px;">↺ রিসেট</button>
          <button onclick="toggleAlphaSound()" id="alphaSoundBtn" class="btn btn-glass" style="font-size:12px;padding:7px 12px;color:#fbbf24;">🎵 432Hz সাউন্ড</button>
        </div>
      </div>
      <div style="background:#0b1120;border:1px solid #fbbf2444;border-radius:18px;padding:20px;">
        <h4 style="color:#fbbf24;margin:0 0 8px;">💻 লাইভ কোড ও ম্যাথ রানার</h4>
        <textarea id="liveCodeEditor" rows="4" style="width:100%;background:#050814;color:#38bdf8;border:1px solid #334155;border-radius:10px;padding:10px;font-family:monospace;font-size:12px;margin-bottom:8px;">let s=[0,1]; for(let i=2;i<10;i++) s.push(s[i-1]+s[i-2]); "Fibonacci: "+s.join(", ");</textarea>
        <button onclick="runLiveSandbox()" class="btn btn-primary" style="font-size:12px;padding:7px 14px;margin-bottom:8px;">⚡ রান করুন</button>
        <div id="liveCodeResult" style="background:#050814;padding:10px;border-radius:8px;color:#34d399;font-family:monospace;font-size:12px;">আউটপুট এখানে দেখাবে...</div>
      </div>
      <div style="background:#0b1120;border:1px solid #f472b644;border-radius:18px;padding:20px;">
        <h4 style="color:#f472b6;margin:0 0 8px;">🏆 ইনস্ট্যান্ট সার্টিফিকেট স্টুডিও</h4>
        <input type="text" id="certStudentName" placeholder="শিক্ষার্থীর নাম লিখুন" style="width:100%;margin-bottom:8px;padding:8px;border-radius:8px;background:#050814;border:1px solid #334155;color:#fff;font-size:12px;" />
        <input type="text" id="certCourseName" value="Mathematics, Science & AI Mastery 2026" style="width:100%;margin-bottom:8px;padding:8px;border-radius:8px;background:#050814;border:1px solid #334155;color:#fff;font-size:12px;" />
        <button onclick="generateVerifiedCert()" class="btn btn-primary" style="font-size:12px;padding:7px 14px;margin-bottom:10px;">✨ তৈরি করুন</button>
        <div id="certPreviewArea"></div>
      </div>
    </div>`;
  window.scrollTo({top:0,behavior:"smooth"});
}

function startVoiceQuestion() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return alert("ভয়েস সাপোর্ট নেই, টাইপ করুন।");
  const r = new SR(); r.lang = "bn-IN";
  r.onresult = e => { document.getElementById("voicePromptInput").value = e.results[0][0].transcript; processFutureAI(); };
  r.start();
}

function processFutureAI() {
  const q = document.getElementById("voicePromptInput").value.trim();
  if (!q) return;
  let ans = `"${q}" — AIMS AI বিশ্লেষণ সম্পন্ন হয়েছে। মূল সূত্র প্রয়োগ করে ধাপে ধাপে সমাধান করুন।`;
  if (q.toLowerCase().includes("newton") || q.includes("নিউটন")) ans = "নিউটনের দ্বিতীয় সূত্র অনুযায়ী, F = ma (বল = ভর × ত্বরণ)।";
  else if (q.toLowerCase().includes("calculus") || q.includes("ক্যালকুলাস")) ans = "ক্যালকুলাস হলো পরিবর্তনের হার (Differentiation) ও সমষ্টি (Integration) নির্ণয়ের গণিত।";
  document.getElementById("futureVoiceOutput").innerHTML = "<b>🤖 AIMS AI:</b> " + ans;
  if ("speechSynthesis" in window) { const u = new SpeechSynthesisUtterance(ans); u.lang = "bn-IN"; speechSynthesis.speak(u); }
}

function toggleFocusTimer() {
  const b = document.getElementById("focusBtn");
  if (focusTimerInterval) { clearInterval(focusTimerInterval); focusTimerInterval = null; b.innerText = "▶ শুরু"; return; }
  b.innerText = "⏸ বিরতি";
  focusTimerInterval = setInterval(() => {
    if (focusSeconds <= 0) { clearInterval(focusTimerInterval); alert("🎉 ফোকাস সেশন সম্পন্ন!"); return; }
    focusSeconds--;
    document.getElementById("focusTimerDisplay").innerText = String(Math.floor(focusSeconds/60)).padStart(2,"0") + ":" + String(focusSeconds%60).padStart(2,"0");
  }, 1000);
}

function resetFocusTimer() {
  clearInterval(focusTimerInterval); focusTimerInterval = null; focusSeconds = 1500;
  document.getElementById("focusTimerDisplay").innerText = "25:00";
  document.getElementById("focusBtn").innerText = "▶ শুরু";
}

function toggleAlphaSound() {
  const b = document.getElementById("alphaSoundBtn");
  if (oscNode) { oscNode.stop(); oscNode = null; b.innerText = "🎵 432Hz সাউন্ড"; return; }
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  oscNode = audioCtx.createOscillator(); const g = audioCtx.createGain();
  oscNode.frequency.setValueAtTime(432, audioCtx.currentTime); g.gain.setValueAtTime(0.03, audioCtx.currentTime);
  oscNode.connect(g); g.connect(audioCtx.destination); oscNode.start();
  b.innerText = "🔇 সাউন্ড বন্ধ";
}

function runLiveSandbox() {
  try { document.getElementById("liveCodeResult").innerText = "✅ আউটপুট: " + eval(document.getElementById("liveCodeEditor").value); }
  catch (e) { document.getElementById("liveCodeResult").innerText = "❌ ত্রুটি: " + e.message; }
}

function generateVerifiedCert() {
  const n = document.getElementById("certStudentName").value.trim();
  const c = document.getElementById("certCourseName").value.trim();
  if (!n) return alert("নাম লিখুন!");
  const id = "AIMS-2026-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("certPreviewArea").innerHTML = `<div style="background:linear-gradient(135deg,#0f172a,#1e1b4b);border:2px solid #fbbf24;border-radius:12px;padding:14px;text-align:center;"><div style="font-size:10px;color:#fbbf24;font-weight:800;">ABHIJEET INSTITUTE OF MATHEMATICS & SCIENCE</div><h4 style="color:#fff;margin:4px 0;">CERTIFICATE OF EXCELLENCE</h4><div style="font-size:18px;font-weight:900;color:#38bdf8;">${n}</div><p style="font-size:11px;color:#e2e8f0;margin:4px 0;">${c}</p><div style="font-size:10px;color:#34d399;font-family:monospace;">ID: ${id} • Signed by Abhijit</div></div>`;
}

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    const vp = document.getElementById("aimsAppViewport");
    if (vp && !document.getElementById("futureLabBanner")) {
      const d = document.createElement("div");
      d.id = "futureLabBanner";
      d.style.cssText = "margin-top:20px;background:linear-gradient(90deg,#a855f72e,#38bdf82e);border:1px solid #c084fc66;border-radius:16px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;cursor:pointer;";
      d.onclick = openFutureSuitePage;
      d.innerHTML = `<div><span style="font-size:11px;color:#e879f9;font-weight:800;">✨ NEW 2026 UPDATE</span><h4 style="color:#fff;margin:4px 0;">🚀 AIMS ফিউচার AI ল্যাব, ভয়েস টিউটর, কোড রানার ও সার্টিফিকেট স্টুডিও</h4></div><button class="btn btn-primary" style="padding:8px 16px;font-size:13px;">প্রবেশ করুন ➔</button>`;
      vp.appendChild(d);
    }
  }, 400);
});
