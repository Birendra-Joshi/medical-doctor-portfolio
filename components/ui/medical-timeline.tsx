"use client";

import { motion } from "framer-motion";
import React from "react";

interface Section {
  id: string;
  label: string;
}

interface SteppedProgressProps {
  sections: Section[];
  currentSection?: string;
  onSectionChange?: (sectionId: string) => void;
}

export const SteppedProgress = ({
  sections,
  currentSection,
  onSectionChange,
}: SteppedProgressProps) => {
  const currentIndex = sections.findIndex((s) => s.id === currentSection);
  const progress = currentIndex >= 0 ? ((currentIndex + 1) / sections.length) * 100 : 0;

  return (
    <div className="w-full space-y-4">
      {/* Progress Bar */}
      <div className="h-1 bg-medical-200 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-teal-500 to-teal-600"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>

      {/* Section Indicators */}
      <div className="flex justify-between items-center gap-2">
        {sections.map((section, index) => (
          <motion.button
            key={section.id}
            onClick={() => onSectionChange?.(section.id)}
            className="flex-1 group"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index <= currentIndex
                    ? "bg-teal-600"
                    : "bg-medical-300 group-hover:bg-medical-400"
                }`}
              />
              <span
                className={`text-xs font-semibold whitespace-nowrap hidden sm:inline transition-colors duration-300 ${
                  index <= currentIndex
                    ? "text-teal-600"
                    : "text-medical-500 group-hover:text-medical-700"
                }`}
              >
                {section.label}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

interface TimelineItemProps {
  year: string | number;
  title: string;
  description?: string;
  isLast?: boolean;
}

export const TimelineItem = ({
  year,
  title,
  description,
  isLast,
}: TimelineItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative pl-8 md:pl-12 pb-8 md:pb-12 last:pb-0"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-0 w-6 h-6 md:w-8 md:h-8 rounded-full bg-white border-4 border-teal-500 flex items-center justify-center shadow-md">
        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-teal-500" />
      </div>

      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[11px] md:left-[15px] top-12 w-1 h-12 bg-teal-200" />
      )}

      {/* Content */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-600 mb-1">
          {year}
        </p>
        <h3 className="text-lg md:text-xl font-bold text-medical-900 mb-2">
          {title}
        </h3>
        {description && (
          <p className="text-medical-600 leading-relaxed">{description}</p>
        )}
      </div>
    </motion.div>
  );
};

interface MedicalCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  onClick?: () => void;
  isHoverable?: boolean;
}

export const MedicalCard = ({
  icon,
  title,
  description,
  badge,
  onClick,
  isHoverable = true,
}: MedicalCardProps) => {
  return (
    <motion.div
      whileHover={isHoverable ? { y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" } : {}}
      onClick={onClick}
      className={`p-6 rounded-lg border border-medical-200 bg-white transition-all duration-300 ${
        onClick || isHoverable ? "cursor-pointer" : ""
      }`}
    >
      {icon && (
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 border border-teal-200 text-teal-600">
          {icon}
        </div>
      )}
      {badge && (
        <div className="mb-3 inline-block">
          <span className="text-xs font-semibold uppercase tracking-wide text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
            {badge}
          </span>
        </div>
      )}
      <h3 className="text-lg font-bold text-medical-900 mb-2">{title}</h3>
      <p className="text-medical-600 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};
