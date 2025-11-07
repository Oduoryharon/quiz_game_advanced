document.addEventListener("DOMContentLoaded", () => {
  console.log("🏁 DOM fully loaded. Initializing page interactivity...");

  // ✅ USER SESSION LOGIC
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const loginLink = document.getElementById("loginLink");
  const signupLink = document.getElementById("signupLink");
  const profileBox = document.getElementById("profileBox");
  const profileToggle = document.getElementById("profileToggle");
  const profileMenu = document.getElementById("profileMenu");
  const profileAvatar = document.getElementById("profileAvatar");
  const welcomeUser = document.getElementById("welcomeUser");
  const logoutBtn = document.getElementById("logoutBtn");

  if (currentUser && currentUser.username) {
    if (loginLink) loginLink.style.display = "none";
    if (signupLink) signupLink.style.display = "none";
    if (profileBox) profileBox.style.display = "flex";
    if (welcomeUser) welcomeUser.textContent = currentUser.username;
    if (profileAvatar) {
      profileAvatar.textContent = currentUser.username.charAt(0).toUpperCase();
      console.log("🆔 Profile avatar set to:", profileAvatar.textContent);
    } else {
      console.warn("⚠️ Profile avatar element not found.");
    }
    console.log("✅ Logged-in user:", currentUser.username);
  } else {
    if (loginLink) loginLink.style.display = "inline-block";
    if (signupLink) signupLink.style.display = "inline-block";
    if (profileBox) profileBox.style.display = "none";
    console.log("👤 No user session found.");
  }

  // ✅ Toggle profile menu
  if (profileToggle && profileMenu) {
    profileToggle.addEventListener("click", () => {
      profileMenu.classList.toggle("active");
      console.log(`📂 Profile menu toggled. Current state: ${profileMenu.classList.contains("active") ? "open" : "closed"}`);
    });
  }

  // ✅ Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      console.log("🚪 User logged out.");
      window.location.reload();
    });
  }

  // ✅ MENU TOGGLE LOGIC
  const menuIcon = document.getElementById("menuIcon");
  const menu = document.getElementById("menu");

  if (menuIcon && menu) {
    menuIcon.addEventListener("click", () => {
      menu.classList.toggle("active");
      console.log(`📂 Menu toggled. Current state: ${menu.classList.contains("active") ? "open" : "closed"}`);
    });

    const menuLinks = menu.querySelectorAll("a");
    menuLinks.forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
        console.log(`🔗 Navigated to ${link.href}`);
      });
    });
  } else {
    console.warn("⚠️ Menu or menu icon not found in DOM.");
  }

  // ✅ START QUIZ BUTTON
  const startQuizBtn = document.getElementById("startQuizBtn");
  if (startQuizBtn) {
    startQuizBtn.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("🚀 Start Quiz button clicked. Redirecting to quiz.html...");
      window.location.href = "quiz.html";
    });
  } else {
    console.warn("⚠️ Start Quiz button not found.");
  }

  // ✅ LOGIN LINK REDIRECT
  if (loginLink) {
    loginLink.addEventListener("click", () => {
      console.log("🔐 Login link clicked. Redirecting to Login.html...");
      window.location.href = "Login.html";
    });
  }

  // ✅ SOCIAL ICON HOVER EFFECTS
  const socialIcons = document.getElementById("socialIcons");
  if (socialIcons) {
    const icons = socialIcons.querySelectorAll("a");
    icons.forEach(icon => {
      icon.addEventListener("mouseenter", () => {
        icon.style.transform = "scale(1.2)";
        icon.style.transition = "transform 0.3s ease";
        console.log(`✨ Hovered over ${icon.querySelector("i")?.className || "unknown icon"}`);
      });
      icon.addEventListener("mouseleave", () => {
        icon.style.transform = "scale(1)";
      });
    });
  } else {
    console.warn("⚠️ Social icons container not found.");
  }

  // ✅ TIME-BASED GREETING
  const hour = new Date().getHours();
  const greetingText = hour < 12
    ? "Good morning, champion!"
    : hour < 18
    ? "Good afternoon, quiz master!"
    : "Good evening, legend!";

  const greeting = document.createElement("p");
  greeting.textContent = greetingText;
  greeting.style.fontWeight = "bold";
  greeting.style.fontSize = "1.2em";
  greeting.style.marginBottom = "10px";

  const contentSection = document.querySelector(".content");
  const firstParagraph = contentSection?.querySelector("p");

  if (contentSection && firstParagraph) {
    contentSection.insertBefore(greeting, firstParagraph);
    console.log(`🕒 Greeting inserted: "${greetingText}"`);
  } else {
    console.warn("⚠️ Could not find target paragraph to insert greeting.");
  }
});
