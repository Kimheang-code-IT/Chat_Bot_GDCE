/**
 * UserProfileHelper — OOP helper for user display data.
 * Works with the authStore user shape: { name?: string; email?: string }.
 * Import from '~/utils' to use in components.
 */

export interface UserLike {
  name?: string | null;
  email?: string | null;
}

export class UserProfileHelper {
  /**
   * Returns the first 2 characters of the user's name or email, uppercased.
   * Falls back to '?' when no user is provided.
   */
  static getInitials(user: UserLike | null | undefined): string {
    if (!user) return "?";
    const source = user.name?.trim() || user.email?.trim();
    if (!source) return "?";
    return source.slice(0, 2).toUpperCase();
  }

  /**
   * Returns a readable display name: user.name, or the local part of the email,
   * or 'User' as the final fallback.
   */
  static getDisplayName(user: UserLike | null | undefined): string {
    if (!user) return "";
    if (user.name?.trim()) return user.name.trim();
    if (user.email?.trim()) return user.email.split("@")[0] ?? "User";
    return "User";
  }

  /**
   * Returns the display name prefixed with '@'.
   * If name already starts with '@', leaves it as-is.
   */
  static getHandle(user: UserLike | null | undefined): string {
    const name = UserProfileHelper.getDisplayName(user);
    if (!name) return "@user";
    return name.startsWith("@") ? name : `@${name}`;
  }
}
