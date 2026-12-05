// Online MCQ Exam & Auto Result Engine
const sampleQuestions = [
  { q: "1. d/dx (e^x) এর মান কত?", options: ["e^x", "x·e^(x-1)", "ln(x)", "1"], ans: 0 },
  { q: "2. আলোর বেগ শূন্য মাধ্যমে কত?", options: ["3 × 10^6 m/s", "3 × 10^8 m/s", "3 × 10^5 m/s", "1.5 × 10^8 m/s"], ans: 1 },
  { q: "3. Artificial Intelligence (AI)-এর জনক কাকে বলা হয়?", options: ["Alan Turing", "John McCarthy", "Isaac Newton", "Albert Einstein"], ans: 1 }
];

function loadExam() {
  const box = document.getElementById("examContainer");
  if (!box) return;
  box.innerHTML = sampleQuestions.map((item, idx) => `
    <div style="margin-bottom:14px; padding:12px; background:#050814; border-radius:8px; border:1px solid #1e293b;">
      <p style="font-weight:600; margin-bottom:8px; color:#fff;">${item.q}</p>
      ${item.options.map((opt, oIdx) => `
        <label style="display:block; font-size:13px; color:#cbd5e1; margin-bottom:4px; cursor:pointer;">
          <input type="radio" name="q${idx}" value="${oIdx}" style="width:auto; margin-right:8px;"> ${opt}
        </label>
      `).join("")}
    </div>
  `).join("") + `<button class="btn btn-primary" onclick="submitExam()">পরীক্ষা সাবমিট ও রেজাল্ট দেখুন</button>`;
}

function submitExam() {
  let score = 0;
  sampleQuestions.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="q${idx}"]:checked`);
    if (selected && parseInt(selected.value) === item.ans) score++;
  });
  const total = sampleQuestions.length;
  const percent = Math.round((score / total) * 100);
  const resBox = document.getElementById("examResult");
  resBox.style.display = "block";
  resBox.innerHTML = `
    <strong>🏆 অটো-জেনারেটেড এক্সাম রেজাল্ট ও সার্টিফিকেট</strong><br>
    • <b>প্রাপ্ত নম্বর:</b> ${score} / ${total} (${percent}%)<br>
    • <b>গ্রেড:</b> ${percent >= 80 ? "A+ (Outstanding)" : percent >= 50 ? "B (Passed)" : "Needs Practice"}<br>
    • <b>Verification ID:</b> AIMS-RES-${Date.now().toString().slice(-6)}
  `;
}

function changeOwnerPassword() {
  const newPass = document.getElementById("newAdminPass").value.trim();
  if (newPass.length < 4) return alert("কমপক্ষে ৪ অক্ষরের পাসওয়ার্ড দিন!");
  localStorage.setItem("aims_admin_pass", newPass);
  alert("নতুন ওনার পাসওয়ার্ড সফলভাবে সেট হয়েছে!");
}

window.addEventListener("DOMContentLoaded", loadExam);
