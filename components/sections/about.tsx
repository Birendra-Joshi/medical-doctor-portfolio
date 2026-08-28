"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { doctorProfile } from "@/data/doctor";

const About = () => {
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
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="about"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto">
            <div className="section-eyebrow text-center justify-center flex">
              ABOUT THE DOCTOR
            </div>
            <h2 className="section-heading text-center">
              A commitment to thoughtful, patient-centered care.
            </h2>
          </motion.div>

          {/* Content Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left - Image */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-sm rounded-xl overflow-hidden shadow-lg border border-medical-200 bg-medical-100">
                {doctorProfile.imageUrl.startsWith("[") ? (
                  <div className="aspect-square w-full flex items-center justify-center">
                    <div className="text-center text-medical-400">
                      <p className="text-sm">Doctor Portrait</p>
                      <p className="text-xs mt-2">Replace with image URL</p>
                    </div>
                  </div>
                ) : (
                  <Image
                    src={doctorProfile.imageUrl}
                    alt={doctorProfile.imageAlt}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-medical-900 mb-4">
                  Professional Background
                </h3>
                <p className="text-medical-700 leading-relaxed">
                  {doctorProfile.biography}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-600 mb-2">
                    Medical Education
                  </p>
                  <p className="text-medical-900 font-semibold">
                    {doctorProfile.education[0]?.degree || "[Medical Degree]"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-600 mb-2">
                    License Status
                  </p>
                  <p className="text-medical-900 font-semibold">
                    {doctorProfile.credentials.licenseYear} - Licensed
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-medical-200">
                <p className="text-sm text-medical-600 italic">
                  — Dr. {doctorProfile.name}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
