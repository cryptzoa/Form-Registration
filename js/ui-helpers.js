/**
 * UI Helpers Module
 * Centralized UI manipulation functions
 */

/**
 * Show loading state in result element
 * @param {HTMLElement} resultElement - Element to display loading state
 * @param {string} message - Loading message to display
 */
export const showLoading = (resultElement, message = "Sedang memproses...") => {
  resultElement.classList.remove("hidden");
  resultElement.className =
    "mt-6 p-4 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 text-sm";
  resultElement.innerHTML = `
    <div class="flex items-center gap-3">
      <svg class="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p>${message}</p>
    </div>
  `;
};

/**
 * Show success message in result element
 * @param {HTMLElement} resultElement - Element to display success message
 * @param {string} message - Success message to display
 */
export const showSuccess = (resultElement, message) => {
  resultElement.classList.remove("hidden");
  resultElement.className =
    "mt-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm";
  resultElement.innerHTML = `
    <div class="flex items-center gap-3">
      <svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <p>${message}</p>
    </div>
  `;
};

/**
 * Show error message in result element
 * @param {HTMLElement} resultElement - Element to display error message
 * @param {string} message - Error message to display
 */
export const showError = (resultElement, message) => {
  resultElement.classList.remove("hidden");
  resultElement.className =
    "mt-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm";
  resultElement.innerHTML = `
    <div class="flex items-center gap-3">
      <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
      <p>${message}</p>
    </div>
  `;
};

/**
 * Show network/connection error
 * @param {HTMLElement} resultElement - Element to display error
 */
export const showConnectionError = (resultElement) => {
  resultElement.classList.remove("hidden");
  resultElement.className =
    "mt-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm";
  resultElement.innerHTML = `
    <div class="flex items-center gap-3">
      <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
      </svg>
      <p><strong>Koneksi Gagal:</strong> Pastikan server backend sudah berjalan di http://localhost:3000</p>
    </div>
  `;
};

/**
 * Clear all error messages
 * @param {Object} errors - Object containing error elements
 */
export const clearErrors = (errors) => {
  Object.values(errors).forEach((el) => (el.textContent = ""));
};

/**
 * Set error message for a specific field
 * @param {HTMLElement} errorElement - Error element to update
 * @param {string} message - Error message
 */
export const setError = (errorElement, message) => {
  errorElement.textContent = message;
};

/**
 * Toggle password visibility
 * @param {HTMLElement} passwordInput - Password input element
 * @param {HTMLElement} eyeIcon - Open eye icon element
 * @param {HTMLElement} eyeSlashIcon - Closed eye icon element
 */
export const togglePasswordVisibility = (
  passwordInput,
  eyeIcon,
  eyeSlashIcon
) => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  eyeIcon.classList.toggle("hidden");
  eyeSlashIcon.classList.toggle("hidden");
};

/**
 * Setup password toggle functionality
 * @param {HTMLElement} toggleButton - Toggle button element
 * @param {HTMLElement} passwordInput - Password input element
 * @param {HTMLElement} eyeIcon - Open eye icon element
 * @param {HTMLElement} eyeSlashIcon - Closed eye icon element
 */
export const setupPasswordToggle = (
  toggleButton,
  passwordInput,
  eyeIcon,
  eyeSlashIcon
) => {
  toggleButton.addEventListener("click", () => {
    togglePasswordVisibility(passwordInput, eyeIcon, eyeSlashIcon);
  });
};
