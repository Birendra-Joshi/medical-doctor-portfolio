"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { doctorProfile } from "@/data/doctor";

const Credentials = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  const credentialsList = [
    {
      icon: "🎓",
      title: "Medical Degree",
      description: doctorProfile.education[0]?.degree || "[Medical Degree]",
      available: true,
    },
    {
      icon: "✓",
      title: "Licensed Medical Doctor",
      description: `License ${doctorProfile.credentials.licenseYear}`,
      available: true,
    },
    {
      icon: "🏥",
      title: "Clinical Training",
      description: doctorProfile.training[0]?.specialization || "[Clinical Training]",
      available: doctorProfile.training.length > 0,
    },
    {
      icon: "🔬",
      title: "Research & Academic Work",
      description: "Research publications and academic contributions",
      available: doctorProfile.research.length > 0,
    },
  ];

  const availableCredentials = credentialsList.filter((c) => c.available);

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-medical-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="section-eyebrow text-center justify-center flex">
              CREDENTIALS
            </div>
            <h2 className="section-heading text-center">Professional Qualifications</h2>
          </motion.div>

          {/* Credentials List */}
          <motion.div variants={containerVariants} className="space-y-4">
            {availableCredentials.map((credential, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="card-base card-hover flex items-start gap-4"
              >
                <div className="flex-shrink-0 text-2xl pt-1">
                  {credential.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg text-medical-900 mb-1">
                    {credential.title}
                  </h3>
                  <p className="text-medical-600 text-sm">
                    {credential.description}
                  </p>
                </div>
                <div className="flex-shrink-0 pt-1">
                  <Check className="w-5 h-5 text-teal-600" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {availableCredentials.length === 0 && (
            <motion.div
              variants={itemVariants}
              className="card-base text-center py-12"
            >
              <p className="text-medical-600">Credentials will be displayed here.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Credentials;
