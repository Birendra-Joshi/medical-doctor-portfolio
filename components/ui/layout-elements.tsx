"use client";

import { motion } from "framer-motion";

interface DividerProps {
  type?: "line" | "dot" | "gradient";
  className?: string;
  animation?: boolean;
}

export const Divider = ({
  type = "line",
  className = "",
  animation = false,
}: DividerProps) => {
  const variants = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1 },
  };

  const dividers = {
    line: (
      <motion.div
        variants={animation ? variants : {}}
        initial={animation ? "hidden" : "visible"}
        animate="visible"
        transition={{ duration: 0.6 }}
        className={`h-1 bg-gradient-to-r from-transparent via-teal-300 to-transparent ${className}`}
      />
    ),
    dot: (
      <div className={`flex justify-center items-center gap-2 ${className}`}>
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
            className="w-2 h-2 rounded-full bg-teal-400"
          />
        ))}
      </div>
    ),
    gradient: (
      <motion.div
        variants={animation ? variants : {}}
        initial={animation ? "hidden" : "visible"}
        animate="visible"
        transition={{ duration: 0.8 }}
        className={`h-1 bg-gradient-to-r from-teal-600 via-teal-400 to-teal-600 rounded-full ${className}`}
      />
    ),
  };

  return dividers[type];
};

interface SectionSpacerProps {
  size?: "sm" | "md" | "lg";
}

export const SectionSpacer = ({ size = "md" }: SectionSpacerProps) => {
  const sizes = {
    sm: "py-8 md:py-12",
    md: "py-12 md:py-20",
    lg: "py-16 md:py-32",
  };

  return <div className={sizes[size]} />;
};

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

export const Container = ({
  children,
  className = "",
  maxWidth = "lg",
}: ContainerProps) => {
  const widths = {
    sm: "max-w-3xl",
    md: "max-w-4xl",
    lg: "max-w-5xl",
    xl: "max-w-6xl",
    "2xl": "max-w-7xl",
    full: "w-full",
  };

  return (
    <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widths[maxWidth]} ${className}`}>
      {children}
    </div>
  );
};

interface GlassomorphicPanelProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassomorphicPanel = ({
  children,
  className = "",
}: GlassomorphicPanelProps) => {
  return (
    <div
      className={`backdrop-blur-sm bg-white/80 border border-white/20 rounded-xl p-6 md:p-8 shadow-lg ${className}`}
    >
      {children}
    </div>
  );
};
