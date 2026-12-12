import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges conditional Tailwind CSS class names safely.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
