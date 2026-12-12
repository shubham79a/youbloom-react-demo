import { validatePhoneNumber } from "@/utils/validation";

const DEFAULT_DEMO_PHONE = "+254712345678";

/**
 * Returns the configured mock valid phone number.
 */
export function getDemoPhoneNumber() {
  return import.meta.env.VITE_DEMO_PHONE || DEFAULT_DEMO_PHONE;
}

/**
 * Performs mock phone authentication.
 *
 * @param {string} rawPhone
 * @returns {{ success: boolean, user?: { phone: string }, error?: string }}
 */
export function authenticateWithPhone(rawPhone) {
  const validation = validatePhoneNumber(rawPhone);
  if (!validation.isValid) {
    return { success: false, error: validation.error };
  }

  const expectedPhone = getDemoPhoneNumber();
  if (validation.normalized !== expectedPhone) {
    return {
      success: false,
      error: `Invalid phone number. Use ${expectedPhone} to sign in.`,
    };
  }

  return {
    success: true,
    user: { phone: validation.normalized },
  };
}
