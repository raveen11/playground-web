/**
 * Pure utility functions for formatting and data manipulation.
 */

export interface UserSummary {
  firstName: string;
  lastName: string;
}

/**
 * Truncates text if it exceeds maxLength and appends an ellipsis (...).
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text) return "";
  if (maxLength <= 0) return "";
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * Formats a currency number into USD format.
 */
export function formatCurrency(amount: number): string {
  if (isNaN(amount) || !isFinite(amount)) return "$0.00";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

/**
 * Capitalizes the first letter of each word in a string.
 */
export function capitalizeWords(input: string): string {
  if (!input) return "";
  return input
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}
