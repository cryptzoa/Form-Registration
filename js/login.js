import { isEmail, isValidPassword } from "./validators.js";
import {
  showLoading,
  showSuccess,
  showError,
  showConnectionError,
  clearErrors,
  setError,
  setupPasswordToggle,
} from "./ui-helpers.js";
import { loginUser } from "./api-service.js";

document.addEventListener("DOMContentLoaded", () => {
  // DOM elements
  const form = document.getElementById("loginForm");
  const emailEl = document.getElementById("email");
  const pwdEl = document.getElementById("password");
  const result = document.getElementById("result");

  // Error elements
  const errors = {
    email: document.getElementById("err-email"),
    password: document.getElementById("err-password"),
  };

  // Setup password toggle functionality
  setupPasswordToggle(
    document.getElementById("togglePassword"),
    pwdEl,
    document.getElementById("eyeIcon"),
    document.getElementById("eyeSlashIcon")
  );

  // Real-time validation handlers
  emailEl.addEventListener("input", () => {
    setError(
      errors.email,
      isEmail(emailEl.value) ? "" : "Alamat email tidak valid"
    );
  });

  pwdEl.addEventListener("input", () => {
    setError(
      errors.password,
      isValidPassword(pwdEl.value) ? "" : "Password minimal 6 karakter"
    );
  });

  // Form submission handler
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors(errors);

    // Validate fields
    let valid = true;

    if (!isEmail(emailEl.value)) {
      setError(errors.email, "Email tidak valid");
      valid = false;
    }

    if (!isValidPassword(pwdEl.value)) {
      setError(errors.password, "Password minimal 6 karakter");
      valid = false;
    }

    if (!valid) return;

    // Prepare credentials
    const credentials = {
      email: emailEl.value.trim(),
      password: pwdEl.value,
    };

    // Submit login
    try {
      showLoading(result, "Memproses login...");

      const data = await loginUser(credentials);

      if (data.success) {
        showSuccess(
          result,
          `<strong class="font-semibold">Selamat datang, ${data.data.name}!</strong> Login berhasil.`
        );
        form.reset();

        // Optional: Save user data or redirect
        // localStorage.setItem('user', JSON.stringify(data.data));
        // setTimeout(() => window.location.href = 'dashboard.html', 1500);
      } else {
        showError(result, `<strong>Error:</strong> ${data.message}`);
      }
    } catch (error) {
      showConnectionError(result);
      console.error("Login error:", error);
    }
  });
});
