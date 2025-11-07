function handleLogin(formId, usernameId, passwordId, messageId, redirectUrl = 'home.html') {
  const form = document.getElementById(formId);
  const usernameInput = document.getElementById(usernameId);
  const passwordInput = document.getElementById(passwordId);
  const messageBox = document.getElementById(messageId);

  if (!form || !usernameInput || !passwordInput || !messageBox) {
    console.warn("⚠️ Missing login elements.");
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
      showMessage('Please fill in all fields.', 'error');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("currentUser", JSON.stringify(data.user)); // ✅ Save active session
        console.log("✅ Login successful:", data.user);
        showMessage('Login successful! Redirecting...', 'success');

        setTimeout(() => {
          window.location.href = redirectUrl;
        }, 1500);
      } else {
        showMessage(data.error || 'Login failed.', 'error');
        console.error("❌ Login failed:", data.error);
      }
    } catch (error) {
      console.error("❌ Network error:", error);
      showMessage('Server error. Please try again later.', 'error');
    }
  });

  function showMessage(msg, type) {
    messageBox.textContent = msg;
    messageBox.style.color = type === 'success' ? 'green' : 'red';
    console.log(`💬 ${msg}`);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  handleLogin('loginForm', 'usernameInput', 'passwordInput', 'messageBox', 'home.html');
});
