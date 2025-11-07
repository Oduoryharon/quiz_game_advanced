document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  if (!form || !nameInput || !emailInput || !messageInput) {
    console.warn("⚠️ Contact form elements not found.");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields before submitting.");
      console.warn("⚠️ Submission blocked: Missing fields.");
      return;
    }

    // ✅ Log to console
    console.log("📨 Contact form submitted:");
    console.log("👤 Name:", name);
    console.log("📧 Email:", email);
    console.log("💬 Message:", message);

    // ✅ Show confirmation
    alert("Thank you for reaching out! We'll get back to you soon.");

    // ✅ Optionally clear the form
    form.reset();
  });
});
