// Input validation utilities
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhoneNumber(phone: string): boolean {
  // Accepts formats: +91-9876543210, +919876543210, 9876543210, etc.
  const phoneRegex = /^[+]?[\d\s-]{10,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
}

export function sanitizeString(input: string): string {
  // Remove potentially dangerous characters
  return input
    .replace(/[<>]/g, "") // Remove < and > to prevent HTML injection
    .trim();
}

export function validateRequired(value: unknown): boolean {
  if (typeof value === "string") {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
}

export function validateDate(dateString: string): boolean {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

export function validateAge(age: string): boolean {
  const num = parseInt(age, 10);
  return !isNaN(num) && num >= 0 && num <= 120;
}

export function validateStatus(status: string): boolean {
  return ["Confirmed", "Pending", "Cancelled"].includes(status);
}
