"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface BadgeProps {
  text: string;
  variant?: "primary" | "secondary" | "accent";
}

export const Badge = ({ text, variant = "primary" }: BadgeProps) => {
  const variants = {
    primary: "bg-teal-50 text-teal-700 border-teal-200",
    secondary: "bg-medical-50 text-medical-700 border-medical-200",
    accent: "bg-white text-medical-900 border-medical-200 shadow-sm",
  };

  return (
    <span
      className={`inline-block px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide border ${variants[variant]}`}
    >
      {text}
    </span>
  );
};

interface StatProps {
  number: string;
  label: string;
  suffix?: string;
}

export const StatDisplay = ({ number, label, suffix }: StatProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-bold text-teal-600 mb-2">
        {number}
        {suffix && <span className="text-xl">{suffix}</span>}
      </div>
      <p className="text-medical-600 text-sm font-medium">{label}</p>
    </motion.div>
  );
};

interface CallToActionButtonProps {
  text: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  icon?: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

export const CallToActionButton = ({
  text,
  onClick,
  variant = "primary",
  icon,
  size = "md",
}: CallToActionButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500";

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantStyles = {
    primary: "bg-teal-600 text-white hover:bg-teal-700 shadow-lg hover:shadow-xl",
    secondary:
      "bg-medical-900 text-white hover:bg-medical-800 shadow-lg hover:shadow-xl",
    outline:
      "bg-transparent border-2 border-teal-600 text-teal-600 hover:bg-teal-50",
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]}`}
    >
      {icon && <span>{icon}</span>}
      {text}
    </motion.button>
  );
};

interface ScrollIndicatorProps {
  onClick?: () => void;
  label?: string;
}

export const ScrollIndicator = ({
  onClick,
  label = "Scroll to explore",
}: ScrollIndicatorProps) => {
  return (
    <motion.button
      onClick={onClick}
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="flex flex-col items-center gap-2 text-medical-600 hover:text-medical-900 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-lg p-2"
      aria-label="Scroll down to next section"
    >
      <span className="text-sm font-medium">{label}</span>
      <ChevronDown size={20} />
    </motion.button>
  );
};

interface CredentialBadgeProps {
  text: string;
  icon?: React.ReactNode;
}

export const CredentialBadge = ({ text, icon }: CredentialBadgeProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
      className="flex items-center gap-2 bg-white rounded-full p-3 shadow-lg border-2 border-teal-500"
    >
      {icon && <span className="text-teal-600">{icon}</span>}
      <span className="text-xs font-semibold text-medical-900">{text}</span>
    </motion.div>
  );
};
