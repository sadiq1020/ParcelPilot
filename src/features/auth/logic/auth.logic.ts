import type { UserRole } from "../types/auth.types";

const DEFAULT_ADMIN_EMAIL = "admin@dispatch.demo";
const DEFAULT_DRIVER_EMAIL = "driver@dispatch.demo";

export function getDemoCredentials(targetRole: UserRole): {
  email: string;
  password: string;
} {
  if (targetRole === "admin") {
    return {
      email: process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? DEFAULT_ADMIN_EMAIL,
      password: process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? "",
    };
  }
  return {
    email: process.env.NEXT_PUBLIC_DRIVER_EMAIL ?? DEFAULT_DRIVER_EMAIL,
    password: process.env.NEXT_PUBLIC_DRIVER_PASSWORD ?? "",
  };
}

export function resolveRoleFromEmail(email: string | null | undefined): UserRole | null {
  if (!email) return null;
  const normalized = email.trim().toLowerCase();
  const adminEmail = (
    process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? DEFAULT_ADMIN_EMAIL
  )
    .trim()
    .toLowerCase();
  const driverEmail = (
    process.env.NEXT_PUBLIC_DRIVER_EMAIL ?? DEFAULT_DRIVER_EMAIL
  )
    .trim()
    .toLowerCase();

  if (normalized === adminEmail) return "admin";
  if (normalized === driverEmail) return "user";
  return null;
}

export function getDefaultRouteForRole(role: UserRole): "/admin" | "/workspace" {
  return role === "admin" ? "/admin" : "/workspace";
}

export function validateLoginFields(
  email: string,
  password: string
): { emailError: string | null; passwordError: string | null } {
  const trimmedEmail = email.trim();
  let emailError: string | null = null;
  let passwordError: string | null = null;

  if (!trimmedEmail) {
    emailError = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    emailError = "Enter a valid email address.";
  }

  if (!password) {
    passwordError = "Password is required.";
  } else if (password.length < 6) {
    passwordError = "Password must be at least 6 characters.";
  }

  return { emailError, passwordError };
}

export function formatFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code: unknown }).code)
      : "";

  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password. Please check your credentials and try again.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error while contacting Firebase. Check your connection and try again.";
    default:
      if (error instanceof Error && error.message) {
        return error.message;
      }
      return "Unable to sign in right now. Please try again.";
  }
}
