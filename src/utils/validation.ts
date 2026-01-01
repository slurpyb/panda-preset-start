/**
 * Validation utilities for the PandaCSS preset wizard
 */

/**
 * Validates npm package name
 * @see https://docs.npmjs.com/cli/v8/configuring-npm/package-json#name
 */
export function validatePackageName(name: string): string | undefined {
  if (!name || name.length === 0) {
    return "Package name is required";
  }

  if (name.length > 214) {
    return "Package name must be 214 characters or less";
  }

  if (name.startsWith(".") || name.startsWith("_")) {
    return "Package name cannot start with . or _";
  }

  if (name !== name.toLowerCase()) {
    return "Package name must be lowercase";
  }

  const invalidChars = /[^a-z0-9\-_@\/]/;
  if (invalidChars.test(name)) {
    return "Package name can only contain lowercase letters, numbers, hyphens, underscores, @ and /";
  }

  return undefined;
}

/**
 * Validates email address
 */
export function validateEmail(email: string): string | undefined {
  if (!email || email.length === 0) {
    return undefined; // Email is optional
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please enter a valid email address";
  }

  return undefined;
}
