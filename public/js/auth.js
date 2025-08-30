// auth.js — register & login logic

function saveToken(token) {
  localStorage.setItem("token", token);
}
function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}
function updateNavUser() {
  // optional: change nav links if user logged in
  const loginLink = document.querySelector('.nav-links a[href="login.html"]');
  if (!loginLink) return;
  const token = localStorage.getItem("token");
  if (token) {
    loginLink.textContent = "Account";
    loginLink.href = "#";
    // add logout option
    let logout = document.getElementById("logoutBtn");
    if (!logout) {
      logout = document.createElement("a");
      logout.id = "logoutBtn";
      logout.textContent = "Logout";
      logout.style.cursor = "pointer";
      logout.style.marginLeft = "8px";
      logout.addEventListener("click", () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        updateNavUser();
        window.location.href = "index.html";
      });
      loginLink.parentElement.appendChild(logout);
    }
  } else {
    loginLink.textContent = "Login";
    loginLink.href = "login.html";
    const logout = document.getElementById("logoutBtn");
    if (logout) logout.remove();
  }
}

async function registerHandler(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  if (!name || !email || !password) return alert("Please fill all fields");

  try {
    const res = await fetch("/api/users/register", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Register failed");
    if (data.token) {
      saveToken(data.token);
      saveUser(data.user || { name, email });
      updateNavUser();
      window.location.href = "index.html";
    } else {
      alert("Registered — please login.");
      window.location.href = "login.html";
    }
  } catch (err) {
    console.error(err);
    alert(err.message || "Registration error");
  }
}

async function loginHandler(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  if (!email || !password) return alert("Please fill all fields");

  try {
    const res = await fetch("/api/users/login", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    saveToken(data.token);
    saveUser(data.user || { email });
    updateNavUser();
    window.location.href = "index.html";
  } catch (err) {
    console.error(err);
    alert(err.message || "Login error");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateNavUser();
  const regForm = document.getElementById("registerForm");
  if (regForm) regForm.addEventListener("submit", registerHandler);

  const loginForm = document.getElementById("loginForm");
  if (loginForm) loginForm.addEventListener("submit", loginHandler);
});
