"use client";

import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { doctorProfile } from "@/data/doctor";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-12 md:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-white to-medical-50"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-6 md:space-y-8">
            {/* Eyebrow */}
            <motion.div
              variants={itemVariants}
              className="section-eyebrow"
            >
              LICENSED MEDICAL DOCTOR
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-medical-900 leading-tight"
            >
              Dr. {doctorProfile.name.split("[")[1]?.split("]")[0] || "Name"}
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-medical-600 italic"
            >
              "{doctorProfile.tagline}"
            </motion.p>

            {/* Bio */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-medical-700 leading-relaxed"
            >
              {doctorProfile.biography}
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => scrollToSection("#about")}
                className="btn-primary"
              >
                View Profile
              </button>
              <button
                onClick={() => scrollToSection("#contact")}
                className="btn-secondary"
              >
                Get in Touch
              </button>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm md:max-w-md">
              {/* Image Container */}
              <div className="relative aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-medical-100">
                {doctorProfile.imageUrl.startsWith("[") ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center text-medical-400">
                      <p className="text-sm">Professional Doctor Portrait</p>
                      <p className="text-xs mt-2">Replace with actual image URL</p>
                    </div>
                  </div>
                ) : (
                  <Image
                    src={doctorProfile.imageUrl}
                    alt={doctorProfile.imageAlt}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
              </div>

              {/* Credential Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-4 -right-4 bg-white rounded-full p-4 shadow-lg border-4 border-teal-500"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
                    <span className="text-teal-600 font-bold">✓</span>
                  </div>
                  <div className="text-xs font-semibold text-medical-900">
                    Licensed<br />Medical Doctor
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <button
          onClick={() => scrollToSection("#credentials-strip")}
          className="flex flex-col items-center gap-2 text-medical-600 hover:text-medical-900 transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-sm font-medium">Scroll to explore</span>
          <ChevronDown size={20} />
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
