export type FieldErrors = Record<string, string>;

const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type SignUpValues = {
  name: string;
  username: string;
  email: string;
  password: string;
};

export function validateSignUp(input: {
  name?: unknown;
  username?: unknown;
  email?: unknown;
  password?: unknown;
}): { errors: FieldErrors; values: SignUpValues } {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const username =
    typeof input.username === "string" ? input.username.trim().toLowerCase() : "";
  const email =
    typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input.password === "string" ? input.password : "";

  const errors: FieldErrors = {};

  if (name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (name.length > 50) {
    errors.name = "Keep your name under 50 characters.";
  }

  if (!USERNAME_RE.test(username)) {
    errors.username =
      "Use 3–20 characters: letters, numbers or underscores only.";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (password.length < 8) {
    errors.password = "Use at least 8 characters.";
  } else if (password.length > 72) {
    errors.password = "Keep your password under 72 characters.";
  }

  return { errors, values: { name, username, email, password } };
}
