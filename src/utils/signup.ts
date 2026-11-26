export const NAME_MAX = 100;
export const EMAIL_MAX = 255;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72; // BCrypt ignores bytes after 72

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type SignupInput = { name: string; email: string; password: string };

// Returns the first problem with the form, or null when it is valid.
export function signupError({ name, email, password }: SignupInput): string | null {
  const trimmedName = name.trim();
  if (!trimmedName) return "Name is required";
  if (trimmedName.length > NAME_MAX) return `Name must be at most ${NAME_MAX} characters`;

  const trimmedEmail = email.trim();
  if (!EMAIL_PATTERN.test(trimmedEmail)) return "Enter a valid email address";
  if (trimmedEmail.length > EMAIL_MAX) return `Email must be at most ${EMAIL_MAX} characters`;

  if (password.length < PASSWORD_MIN) return `Password must be at least ${PASSWORD_MIN} characters`;
  if (password.length > PASSWORD_MAX) return `Password must be at most ${PASSWORD_MAX} characters`;
  if (!password.trim()) return "Password cannot be only spaces";

  return null;
}
