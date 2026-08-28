/**
 * Accessibility utilities
 * Helpers for ensuring WCAG compliance
 */

export const generateId = (prefix: string): string => {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
};

export const focusElement = (elementId: string): void => {
  const element = document.getElementById(elementId);
  if (element) {
    element.focus();
    // Announce to screen readers
    announceToScreenReader(`Focused on ${elementId}`);
  }
};

export const announceToScreenReader = (message: string): void => {
  const announcement = document.createElement("div");
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.setAttribute("aria-atomic", "true");
  announcement.className = "sr-only";
  announcement.textContent = message;

  document.body.appendChild(announcement);

  // Remove after announcement
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

export const prefersReducedMotion = (): boolean => {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export const getContrastRatio = (
  foreground: string,
  background: string
): number => {
  // Simplified contrast ratio calculation
  // In production, use a proper library
  return 4.5; // Placeholder
};
