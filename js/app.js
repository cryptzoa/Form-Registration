import {
  isEmail,
  isValidPassword,
  passwordsMatch,
  isValidPhone,
  isRequired,
  hasSelection,
} from "./validators.js";
import {
  showLoading,
  showSuccess,
  showError,
  showConnectionError,
  clearErrors,
  setError,
  setupPasswordToggle,
} from "./ui-helpers.js";
import { registerUser } from "./api-service.js";

document.addEventListener("DOMContentLoaded", () => {
  // DOM elements
  const form = document.getElementById("regForm");
  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const phoneEl = document.getElementById("phone");
  const majorEl = document.getElementById("major");
  const pwdEl = document.getElementById("password");
  const confEl = document.getElementById("confirm");
  const termsEl = document.getElementById("terms");
  const result = document.getElementById("result");

  // Error elements
  const errors = {
    name: document.getElementById("err-name"),
    email: document.getElementById("err-email"),
    phone: document.getElementById("err-phone"),
    major: document.getElementById("err-major"),
    password: document.getElementById("err-password"),
    confirm: document.getElementById("err-confirm"),
    terms: document.getElementById("err-terms"),
  };

  // Initialize International Tel Input
  let iti;
  setTimeout(() => {
    iti = window.intlTelInput(phoneEl, {
      initialCountry: "id",
      preferredCountries: ["id", "us", "gb", "sg", "my"],
      separateDialCode: true,
      nationalMode: true,
      autoPlaceholder: "aggressive",
      formatOnDisplay: true,
      strictMode: true,
      utilsScript:
        "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/18.2.1/js/utils.js",
    });

    // Restrict phone input to numbers only
    phoneEl.addEventListener("keypress", (e) => {
      if (
        e.key === "Backspace" ||
        e.key === "Delete" ||
        e.key === "Tab" ||
        e.key === "Escape" ||
        e.key === "Enter" ||
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        (e.key >= "0" && e.key <= "9") ||
        e.key === "+" ||
        e.key === " "
      ) {
        return;
      }
      e.preventDefault();
    });

    // Setup password toggle functionality
    setupPasswordToggle(
      document.getElementById("togglePassword"),
      pwdEl,
      document.getElementById("eyeIcon"),
      document.getElementById("eyeSlashIcon")
    );

    setupPasswordToggle(
      document.getElementById("toggleConfirm"),
      confEl,
      document.getElementById("eyeIconConfirm"),
      document.getElementById("eyeSlashIconConfirm")
    );

    // Real-time validation handlers
    emailEl.addEventListener("input", () => {
      setError(
        errors.email,
        isEmail(emailEl.value) ? "" : "Alamat email tidak valid"
      );
    });

    phoneEl.addEventListener("input", () => {
      if (phoneEl.value.trim()) {
        setError(
          errors.phone,
          isValidPhone(iti) ? "" : "Nomor telepon tidak valid"
        );
      } else {
        setError(errors.phone, "");
      }
    });

    majorEl.addEventListener("change", () => {
      setError(
        errors.major,
        hasSelection(majorEl.value) ? "" : "Pilih jurusan Anda"
      );
    });

    pwdEl.addEventListener("input", () => {
      setError(
        errors.password,
        isValidPassword(pwdEl.value) ? "" : "Password minimal 6 karakter"
      );
    });

    confEl.addEventListener("input", () => {
      setError(
        errors.confirm,
        passwordsMatch(pwdEl.value, confEl.value) ? "" : "Password tidak cocok"
      );
    });

    termsEl.addEventListener("change", () => {
      setError(
        errors.terms,
        termsEl.checked ? "" : "Anda harus menyetujui syarat dan ketentuan"
      );
    });

    // Form submission handler
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrors(errors);

      // Validate all fields
      let valid = true;

      if (!isRequired(nameEl.value)) {
        setError(errors.name, "Nama wajib diisi");
        valid = false;
      }

      if (!isEmail(emailEl.value)) {
        setError(errors.email, "Email tidak valid");
        valid = false;
      }

      if (!isRequired(phoneEl.value)) {
        setError(errors.phone, "Nomor telepon wajib diisi");
        valid = false;
      } else if (!isValidPhone(iti)) {
        setError(errors.phone, "Nomor telepon tidak valid");
        valid = false;
      }

      if (!hasSelection(majorEl.value)) {
        setError(errors.major, "Pilih jurusan Anda");
        valid = false;
      }

      if (!isValidPassword(pwdEl.value)) {
        setError(errors.password, "Password minimal 6 karakter");
        valid = false;
      }

      if (!passwordsMatch(pwdEl.value, confEl.value)) {
        setError(errors.confirm, "Password tidak sama");
        valid = false;
      }

      if (!termsEl.checked) {
        setError(errors.terms, "Anda harus menyetujui syarat dan ketentuan");
        valid = false;
      }

      if (!valid) return;

      // Prepare user data
      const userData = {
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        phone: iti.getNumber(),
        jurusan: majorEl.value,
        password: pwdEl.value,
      };

      // Submit registration
      try {
        showLoading(result, "Sedang memproses registrasi...");

        const data = await registerUser(userData);

        if (data.success) {
          showSuccess(
            result,
            `<strong class="font-semibold">${data.data.name}</strong> berhasil terdaftar dengan email <strong class="font-semibold">${data.data.email}</strong>`
          );
          form.reset();
          iti.setNumber("");
        } else {
          showError(result, `<strong>Error:</strong> ${data.message}`);
        }
      } catch (error) {
        showConnectionError(result);
        console.error("Registration error:", error);
      }
    });
  }, 100);
});
