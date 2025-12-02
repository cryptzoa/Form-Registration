/**
 * Validators Module
 * Centralized validation functions for form inputs
 */

/**
 * Validate email format using regex
 * @param {string} email - Email address to validate
 * @returns {boolean} True if valid email format
 */
export const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/**
 * Validate password length
 * @param {string} password - Password to validate
 * @param {number} minLength - Minimum required length (default: 6)
 * @returns {boolean} True if password meets length requirement
 */
export const isValidPassword = (password, minLength = 6) => {
  return password.length >= minLength;
};

/**
 * Check if two passwords match
 * @param {string} password - Original password
 * @param {string} confirmPassword - Confirmation password
 * @returns {boolean} True if passwords match
 */
export const passwordsMatch = (password, confirmPassword) => {
  return password === confirmPassword;
};

/**
 * Validate phone number using intl-tel-input instance
 * @param {object} itiInstance - intlTelInput instance
 * @returns {boolean} True if phone number is valid
 */
export const isValidPhone = (itiInstance) => {
  return itiInstance.isValidNumber();
};

/**
 * Validate required field (non-empty after trim)
 * @param {string} value - Value to validate
 * @returns {boolean} True if field is not empty
 */
export const isRequired = (value) => {
  return value.trim().length > 0;
};

/**
 * Validate select/dropdown has a value selected
 * @param {string} value - Selected value
 * @returns {boolean} True if a value is selected
 */
export const hasSelection = (value) => {
  return value !== "" && value !== null && value !== undefined;
};
