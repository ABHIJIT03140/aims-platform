import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, doc, setDoc, getDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBrAPG04bOWUiLc9lQKLIfxrCgMtjHKsUA",
  authDomain: "aims-platform-a70fb.firebaseapp.com",
  projectId: "aims-platform-a70fb",
  storageBucket: "aims-platform-a70fb.firebasestorage.app",
  messagingSenderId: "681633175707",
  appId: "1:681633175707:web:199f60088f236f93bb4e3e",
  measurementId: "G-V3YW5REF3H"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
window.aimsDB = db;

// Save Student Admission to Cloud
window.saveAdmissionCloud = async function(studentData) {
  try {
    const docRef = await addDoc(collection(db, "admissions"), {
      ...studentData,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (e) {
    console.error("Cloud Save Error:", e);
    return null;
  }
};

// Save Teacher Application to Cloud
window.saveTeacherCloud = async function(teacherData) {
  try {
    const docRef = await addDoc(collection(db, "teachers"), {
      ...teacherData,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (e) {
    console.error("Cloud Save Error:", e);
    return null;
  }
};

// Save Global Site Settings & Courses to Cloud
window.saveGlobalSettingsCloud = async function(settingsObj) {
  try {
    await setDoc(doc(db, "config", "site_settings"), settingsObj, { merge: true });
    alert("✅ পরিবর্তনগুলো গ্লোবাল ক্লাউড ডাটাবেসে সেভ হয়েছে! এখন সবাই এটি দেখতে পাবে।");
  } catch (e) {
    alert("ডাটাবেস সেভ এরর: " + e.message);
  }
};

// Load Global Settings & Live Records on Page Load
async function syncFromCloud() {
  try {
    const snap = await getDoc(doc(db, "config", "site_settings"));
    if (snap.exists()) {
      const data = snap.data();
      if (data.brandName) {
        document.querySelectorAll(".brand-title, h1").forEach(el => {
          if (el.innerText.includes("ABHIJEET")) el.innerText = data.brandName;
        });
      }
      if (data.primaryColor) {
        document.documentElement.style.setProperty("--primary", data.primaryColor);
      }
    }

    // Load Live Student & Teacher Counts for Owner Panel
    const admSnap = await getDocs(collection(db, "admissions"));
    const tchSnap = await getDocs(collection(db, "teachers"));
    const statsEl = document.getElementById("cloudLiveStats");
    if (statsEl) {
      let admList = [];
      admSnap.forEach(d => admList.push(`<li>🎓 ${d.data().name || "Student"} (${d.data().course || "Course"})</li>`));
      let tchList = [];
      tchSnap.forEach(d => tchList.push(`<li>👨‍🏫 ${d.data().name || "Teacher"} (${d.data().subject || "Subject"})</li>`));
      statsEl.innerHTML = `
        <div style="padding:12px; background:#050814; border-radius:10px; border:1px solid #334155; margin-top:12px;">
          <h4 style="color:#38bdf8; margin-bottom:8px;">☁️ লাইভ গ্লোবাল ডাটাবেস রেকর্ডস (মোট ছাত্র: ${admSnap.size} | মোট শিক্ষক: ${tchSnap.size})</h4>
          <ul style="font-size:13px; color:#cbd5e1; padding-left:18px; margin-bottom:8px;">${admList.join("") || "<li>এখনো কোনো অনলাইন ভর্তি জমা পড়েনি</li>"}</ul>
          <ul style="font-size:13px; color:#fbbf24; padding-left:18px;">${tchList.join("") || "<li>এখনো কোনো শিক্ষক আবেদন জমা পড়েনি</li>"}</ul>
        </div>
      `;
    }
  } catch (err) {
    console.log("Cloud sync ready:", err.message);
  }
}

window.addEventListener("DOMContentLoaded", syncFromCloud);
