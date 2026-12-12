/**
 * Validates a phone number input for login.
 * Requires a non-empty value starting with +254 followed by 9 digits.
 *
 * @param {string} rawPhone
 * @returns {{ isValid: boolean, normalized: string, error: string | null }}
 */
export function validatePhoneNumber(rawPhone) {
  const normalized = typeof rawPhone === "string" ? rawPhone.trim().replace(/\s+/g, "") : "";

  if (!normalized) {
    return {
      isValid: false,
      normalized,
      error: "Phone number is required.",
    };
  }

  if (!normalized.startsWith("+254")) {
    return {
      isValid: false,
      normalized,
      error: "Phone number must start with the +254 country code.",
    };
  }

  if (!/^\+254\d{9}$/.test(normalized)) {
    return {
      isValid: false,
      normalized,
      error: "Enter a valid phone number (e.g., +254712345678).",
    };
  }

  return {
    isValid: true,
    normalized,
    error: null,
  };
}
