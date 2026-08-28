"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface MedicalImageProps {
  src: string;
  alt: string;
  title?: string;
  isPlaceholder?: boolean;
  priority?: boolean;
  objectFit?: "cover" | "contain" | "fill";
}

export const MedicalImage = ({
  src,
  alt,
  title,
  isPlaceholder = false,
  priority = false,
  objectFit = "cover",
}: MedicalImageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-full h-full rounded-xl overflow-hidden border border-medical-200 shadow-lg bg-medical-50"
    >
      {isPlaceholder ? (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-medical-50 to-medical-100">
          <div className="text-center space-y-2">
            <div className="text-4xl">🏥</div>
            <p className="text-medical-600 text-sm font-medium">{title}</p>
            <p className="text-medical-400 text-xs">Replace with image URL</p>
          </div>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className={`object-${objectFit}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      )}
    </motion.div>
  );
};

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export const TestimonialCard = ({
  quote,
  author,
  role,
  avatar,
}: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="p-6 rounded-lg bg-gradient-to-br from-white to-medical-50 border border-medical-200 shadow-sm"
    >
      {/* Quote mark */}
      <div className="text-4xl text-teal-300 mb-3">"</div>
      <p className="text-medical-700 italic leading-relaxed mb-4">{quote}</p>
      <div className="flex items-center gap-3 pt-4 border-t border-medical-200">
        {avatar && (
          <Image
            src={avatar}
            alt={author}
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover"
          />
        )}
        <div>
          <p className="font-semibold text-medical-900">{author}</p>
          <p className="text-xs text-medical-600">{role}</p>
        </div>
      </div>
    </motion.div>
  );
};

interface AlertProps {
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  icon?: React.ReactNode;
}

export const Alert = ({ type, title, message, icon }: AlertProps) => {
  const typeStyles = {
    info: "bg-blue-50 border-blue-200 text-blue-900",
    success: "bg-teal-50 border-teal-200 text-teal-900",
    warning: "bg-amber-50 border-amber-200 text-amber-900",
    error: "bg-red-50 border-red-200 text-red-900",
  };

  const iconStyles = {
    info: "text-blue-600",
    success: "text-teal-600",
    warning: "text-amber-600",
    error: "text-red-600",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-lg border ${typeStyles[type]} flex gap-3`}
    >
      {icon && <div className={`flex-shrink-0 ${iconStyles[type]}`}>{icon}</div>}
      <div className="flex-1">
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-sm opacity-90">{message}</p>
      </div>
    </motion.div>
  );
};
