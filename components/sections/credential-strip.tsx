"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, BookOpen } from "lucide-react";
import { doctorProfile } from "@/data/doctor";

const credentialItems = [
  {
    icon: CheckCircle2,
    label: "Medical License",
    value: doctorProfile.credentials.license,
    description: `Licensed in ${doctorProfile.credentials.licenseYear}`,
  },
  {
    icon: Award,
    label: "Medical Degree",
    value: "MD / MBBS",
    description: "Doctor of Medicine or Bachelor of Medicine",
  },
  {
    icon: BookOpen,
    label: "Clinical Training",
    value: "Completed",
    description: "Comprehensive medical training and internship",
  },
];

const CredentialStrip = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="credentials-strip"
      className="bg-white border-t border-b border-medical-200 py-12 md:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6"
        >
          {credentialItems.map((item, index) => {
            const Icon = item.icon;
            const isPlaceholder = item.value.startsWith("[");

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 border border-teal-200">
                    <Icon className="h-6 w-6 text-teal-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-600 mb-1">
                    {item.label}
                  </p>
                  <p
                    className={`text-base font-semibold text-medical-900 ${
                      isPlaceholder ? "text-medical-400" : ""
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="text-sm text-medical-600 mt-1">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CredentialStrip;
