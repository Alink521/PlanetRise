// -------------------------------
// LOAD USER FROM STORAGE
// -------------------------------
function getUsers() {
  return JSON.parse(localStorage.getItem("planet_users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("planet_users", JSON.stringify(users));
}

function saveCurrentUser(user) {
  localStorage.setItem("planet_current_user", JSON.stringify(user));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("planet_current_user"));
}



// -------------------------------
// SIGNUP LOGIC
// -------------------------------
const signupForm = document.querySelector("#signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.querySelector("#signup-name").value.trim();
    const email = document.querySelector("#signup-email").value.trim();
    const password = document.querySelector("#signup-password").value.trim();

    let users = getUsers();

    // check if account already exists
    if (users.find(u => u.email === email)) {
      alert("Account already exists!");
      return;
    }

    const newUser = {
      name,
      email,
      password,
      points: 0,
      badges: [],
      lessons: {},
      moodHistory: []
    };

    users.push(newUser);
    saveUsers(users);
    saveCurrentUser(newUser);

    alert("Account created successfully!");
    window.location.href = "dashboard.html";
  });
}



// -------------------------------
// LOGIN LOGIC
// -------------------------------
const loginForm = document.querySelector("#login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.querySelector("#login-email").value.trim();
    const password = document.querySelector("#login-password").value.trim();

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      alert("Incorrect email or password!");
      return;
    }

    saveCurrentUser(user);
    alert("Login successful!");
    window.location.href = "dashboard.html";
  });
}



// -------------------------------
// PROTECT PAGES (optional)
// -------------------------------
function protectPage() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
  }
}
