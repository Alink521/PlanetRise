// 🌿 Loader Animation
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.style.opacity = "0";
  setTimeout(() => loader.style.display = "none", 500);
});

// 📱 Mobile Menu Toggle
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("show");
});

// 🌙 Theme Toggle with Memory
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") document.body.classList.add("dark-mode");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light"
  );
});

// 🧾 ==== SCHEDULE FORM LOGIC ====

// Form Elements
const form = document.querySelector(".schedule-form");
const statusBox = document.querySelector(".status-box");
const historyList = document.querySelector(".history-list");

// Load saved pickups on page open
window.addEventListener("DOMContentLoaded", () => {
  loadHistory();
  loadStatus();
});

// 📌 Handle Form Submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const wasteType = document.getElementById("waste-type").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const message = document.getElementById("message").value;

  // Create pickup object
  const pickup = {
    name,
    address,
    wasteType,
    date,
    time,
    message,
    agent: assignAgent()
  };

  // Save to localStorage
  savePickup(pickup);

  // Update UI
  updateStatus(pickup);
  addToHistory(pickup);

  alert("Pickup Request Submitted Successfully! 🚛");
  form.reset();
});

// 🎯 Assign agent automatically based on waste type
function assignAgent() {
  const agents = ["Hannah", "Busayo", "Michael", "Zara"];
  return agents[Math.floor(Math.random() * agents.length)];
}

// 💾 Save pickup to localStorage
function savePickup(pickup) {
  localStorage.setItem("latestPickup", JSON.stringify(pickup));

  let history = JSON.parse(localStorage.getItem("pickupHistory")) || [];
  history.unshift(pickup);
  localStorage.setItem("pickupHistory", JSON.stringify(history));
}

// 📌 Load status on page open
function loadStatus() {
  const pickup = JSON.parse(localStorage.getItem("latestPickup"));
  if (pickup) updateStatus(pickup);
}

// 📌 Update Live Status box
function updateStatus(data) {
  statusBox.innerHTML = `
    <h3>Next Scheduled Pickup</h3>
    <p><strong>Date:</strong> ${data.date}</p>
    <p><strong>Time:</strong> ${data.time}</p>
    <p><strong>Agent:</strong> ${data.agent}</p>
    <p><strong>Status:</strong> Scheduled ✔</p>
  `;

  statusBox.classList.add("pop");
  setTimeout(() => statusBox.classList.remove("pop"), 500);
}

// 🕒 Add to history section
function addToHistory(data) {
  const card = document.createElement("div");
  card.className = "history-card fade-card";

  card.innerHTML = `
    <p><strong>${data.wasteType} Waste</strong></p>
    <p>Pickup Address: ${data.address}</p>
    <p>Date: ${data.date}</p>
    <p>Agent: ${data.agent}</p>
  `;

  historyList.prepend(card);

  setTimeout(() => card.classList.add("show"), 100);
}

// Load all previous history
function loadHistory() {
  const history = JSON.parse(localStorage.getItem("pickupHistory")) || [];
  historyList.innerHTML = "";

  history.forEach(data => {
    const card = document.createElement("div");
    card.className = "history-card fade-card show";

    card.innerHTML = `
      <p><strong>${data.wasteType} Waste</strong></p>
      <p>Pickup Address: ${data.address}</p>
      <p>Date: ${data.date}</p>
      <p>Agent: ${data.agent}</p>
    `;

    historyList.appendChild(card);
  });
}
// ==========================
// WELLNESS PAGE FEATURES
// ==========================

// -------- MODALS ----------
function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add("show");
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove("show");
}

// -------- JOURNAL MODAL ----------
const openJournal = document.getElementById("open-journal");
const closeJournal = document.getElementById("close-journal");
const saveMood = document.getElementById("save-mood");
const journalHistory = document.getElementById("journal-history");

if (openJournal) openJournal.onclick = () => openModal("journal-modal");
if (closeJournal) closeJournal.onclick = () => closeModal("journal-modal");

// Load journal entries
function loadJournal() {
  const entries = JSON.parse(localStorage.getItem("moodJournal")) || [];
  journalHistory.innerHTML = entries
    .map(
      e => `<div class="journal-entry">
              <strong>${e.mood}</strong>
              <p>${e.note}</p>
              <span>${e.date}</span>
           </div>`
    )
    .join("");
}
loadJournal();

// Save journal entry
if (saveMood) {
  saveMood.onclick = () => {
    const mood = document.getElementById("mood-select").value;
    const note = document.getElementById("mood-note").value;

    if (!mood) return alert("Please select a mood.");

    const entry = {
      mood,
      note,
      date: new Date().toLocaleDateString()
    };

    const entries = JSON.parse(localStorage.getItem("moodJournal")) || [];
    entries.unshift(entry);
    localStorage.setItem("moodJournal", JSON.stringify(entries));

    loadJournal();
    alert("Mood saved ✔");
  };
}

// -------- MEDITATION MODAL ----------
const playMeditation = document.getElementById("play-meditation");
const closeMeditation = document.getElementById("close-meditation");

if (playMeditation) playMeditation.onclick = () => openModal("meditation-modal");
if (closeMeditation) {
  closeMeditation.onclick = () => {
    closeModal("meditation-modal");
    document.getElementById("meditation-audio").pause();
  };
}

// -------- PEER SUPPORT ----------
const joinGroup = document.getElementById("join-group");
const closeGroup = document.getElementById("close-group");

if (joinGroup) joinGroup.onclick = () => openModal("group-modal");
if (closeGroup) closeGroup.onclick = () => closeModal("group-modal");
/* -------------------------------
   PROFILE PAGE — LOAD DATA
--------------------------------*/
document.addEventListener("DOMContentLoaded", () => {
  if (document.body.contains(document.getElementById("profile-name"))) {

    const user = JSON.parse(localStorage.getItem("planetUser")) || {
      name: "Guest",
      email: "guest@example.com",
      avatar: "A",
      points: 1000,
      badges: 4,
      lessons: 12
    };

    document.getElementById("profile-name").textContent = user.name;
    document.getElementById("profile-email").textContent = user.email;
    document.getElementById("profile-avatar").textContent = user.avatar;
    document.getElementById("profile-points").textContent = user.points;
    document.getElementById("profile-badges").textContent = user.badges;
    document.getElementById("profile-lessons").textContent = user.lessons;
  }
});

/* -------------------------------
   LOGOUT
--------------------------------*/
if (document.getElementById("logout-btn")) {
  document.getElementById("logout-btn").onclick = () => {
    localStorage.removeItem("planetUser");
    alert("You have logged out.");
    window.location.href = "login.html";
  };
}
/* -----------------------------------
   EDIT PROFILE PAGE
----------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("edit-profile-form")) {
    
    const user = JSON.parse(localStorage.getItem("planetUser")) || {
      name: "",
      email: "",
      avatar: "A",
      bio: ""
    };

    // Fill form with saved data
    document.getElementById("edit-name").value = user.name;
    document.getElementById("edit-email").value = user.email;
    document.getElementById("edit-avatar").value = user.avatar;
    document.getElementById("edit-bio").value = user.bio || "";

    // Save changes
    document.getElementById("edit-profile-form").onsubmit = (e) => {
      e.preventDefault();

      user.name = document.getElementById("edit-name").value;
      user.email = document.getElementById("edit-email").value;
      user.avatar = document.getElementById("edit-avatar").value.toUpperCase();
      user.bio = document.getElementById("edit-bio").value;

      localStorage.setItem("planetUser", JSON.stringify(user));

      alert("Profile updated successfully!");
      window.location.href = "profile.html";
    };
  }
});
