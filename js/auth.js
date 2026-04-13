/* ═══ AUTH SYSTEM ═══ */
const MEMBER_CODE = "BHSFBLA2025";
const OFFICER_CODE = "BHSOFFICER26";

function getRole() {
  return sessionStorage.getItem("fbla_role");
}
function isOfficer() {
  return getRole() === "officer";
}
function logout() {
  sessionStorage.removeItem("fbla_role");
  window.location.href = "index.html";
}

function initAuth() {
  const overlay = document.getElementById("auth-overlay");
  const input = document.getElementById("auth-input");
  const btn = document.getElementById("auth-btn");
  const errorEl = document.getElementById("auth-error");

  const homeBtn = document.getElementById("home-login-btn");

  if (getRole()) {
    if (overlay) overlay.classList.add("hidden");
    setTimeout(() => { if (overlay) overlay.remove(); }, 400);
    if (homeBtn) {
      homeBtn.textContent = "Go to Portal";
      homeBtn.onclick = () => window.location.href = "points.html";
    }
    onAuthReady();
    return;
  }

  if (homeBtn && overlay) {
    homeBtn.addEventListener("click", () => {
      overlay.classList.remove("hidden");
      setTimeout(() => input.focus(), 100);
    });
  }

  if (!overlay) return;

  function tryLogin() {
    const val = input.value.trim();
    if (val === OFFICER_CODE || val === MEMBER_CODE) {
      sessionStorage.setItem("fbla_role", val === OFFICER_CODE ? "officer" : "member");
      overlay.classList.add("hidden");
      setTimeout(() => overlay.remove(), 400);
      onAuthReady();
      if (homeBtn) {
        window.location.href = "points.html";
      }
    } else {
      errorEl.textContent = "Invalid code. Please try again.";
      input.classList.add("error");
    }
  }

  btn.addEventListener("click", tryLogin);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryLogin();
  });
  input.addEventListener("input", () => {
    errorEl.textContent = "";
    input.classList.remove("error");
  });
  input.focus();
}

function onAuthReady() {
  // update navbar role badge
  const badge = document.getElementById("role-badge");
  if (badge) {
    const role = getRole();
    badge.textContent = role === "officer" ? "Officer" : "Member";
    badge.className = "role-badge " + (role === "officer" ? "officer" : "member");
  }
  // show officer-only elements
  if (isOfficer()) {
    document.querySelectorAll(".officer-only").forEach((el) => {
      el.style.display = "";
    });
  }
  // fire custom event for page-specific init
  document.dispatchEvent(new Event("authReady"));
}

/* ═══ NAVBAR ═══ */
function initNavbar() {
  // scroll shadow
  window.addEventListener("scroll", () => {
    document.querySelector(".navbar")?.classList.toggle("scrolled", window.scrollY > 10);
  });
  // hamburger
  const ham = document.getElementById("hamburger");
  const mob = document.getElementById("mobile-menu");
  if (ham && mob) {
    ham.addEventListener("click", () => mob.classList.toggle("open"));
  }
  // logout buttons
  document.querySelectorAll(".btn-logout").forEach((b) => b.addEventListener("click", logout));
  // highlight active link
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initAuth();
});
