function handleSignUp(formId, usernameId, emailId, passwordId, termsId, messageId) {
  const form = document.getElementById(formId);
  const usernameInput = document.getElementById(usernameId);
  const emailInput = document.getElementById(emailId);
  const passwordInput = document.getElementById(passwordId);
  const termsCheckbox = document.getElementById(termsId);
  const messageBox = document.getElementById(messageId);

  if (!form || !usernameInput || !emailInput || !passwordInput || !termsCheckbox || !messageBox) {
    console.warn("⚠️ Missing signup elements.");
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const agreed = termsCheckbox.checked;

    if (!username || !email || !password || !agreed) {
      showMessage('Please complete all fields and agree to the terms.', 'error');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/signup.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (data.success) {
        const newUser = { 
          id: data.user_id, 
          username: data.username, 
          email: email 
        };
        localStorage.setItem("currentUser", JSON.stringify(newUser));
        console.log("✅ New user signed up:", newUser);
        showMessage('Account created! Redirecting to home...', 'success');

        setTimeout(() => {
          window.location.href = 'home.html';
        }, 1500);
      } else {
        showMessage(data.error || 'Signup failed.', 'error');
        console.error("❌ Signup failed:", data.error);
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
  handleSignUp('signupForm', 'username', 'email', 'password', 'terms', 'message');
});
