import { nextui } from "@nextui-org/react";

/**
 * Testing utility for form validation
 * Use in development to verify form constraints
 */

export const validateFormField = (
  fieldName: string,
  value: string,
  rules: {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
  }
): string | null => {
  if (rules.required && !value.trim()) {
    return `${fieldName} is required`;
  }

  if (rules.minLength && value.length < rules.minLength) {
    return `${fieldName} must be at least ${rules.minLength} characters`;
  }

  if (rules.maxLength && value.length > rules.maxLength) {
    return `${fieldName} must be less than ${rules.maxLength} characters`;
  }

  if (rules.pattern && !rules.pattern.test(value)) {
    return `${fieldName} format is invalid`;
  }

  return null;
};

export const FORM_VALIDATION_RULES = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 100,
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  phone: {
    minLength: 10,
    maxLength: 20,
    pattern: /^[\d+\-\s()]+$/,
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 5000,
  },
};
