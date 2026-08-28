"use client";

import { motion } from "framer-motion";
import { doctorProfile } from "@/data/doctor";

const ResearchSection = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const hasResearch = doctorProfile.research && doctorProfile.research.length > 0;
  const hasCertifications =
    doctorProfile.certifications && doctorProfile.certifications.length > 0;

  if (!hasResearch && !hasCertifications) {
    return (
      <section
        id="research"
        className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="text-center">
              <div className="section-eyebrow text-center justify-center flex">
                RESEARCH & ACADEMIC WORK
              </div>
              <h2 className="section-heading text-center">Publications & Research</h2>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="card-base text-center py-12 bg-medical-50 border-medical-200"
            >
              <p className="text-medical-600 text-lg">
                Research and academic work will be added here as it becomes available.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="research"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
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
              RESEARCH & ACADEMIC WORK
            </div>
            <h2 className="section-heading text-center">Publications & Research</h2>
          </motion.div>

          {/* Research Papers */}
          {hasResearch && (
            <motion.div variants={containerVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-medical-900 mb-6">
                Research Papers
              </h3>
              {doctorProfile.research.map((paper, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                  className="card-base card-hover"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl font-light text-teal-600 flex-shrink-0">
                      📄
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-teal-600 mb-1">
                        {paper.year}
                      </p>
                      <h4 className="font-semibold text-lg text-medical-900 mb-2">
                        {paper.title}
                      </h4>
                      <p className="text-medical-600 leading-relaxed">
                        {paper.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Certifications */}
          {hasCertifications && (
            <motion.div variants={containerVariants} className="space-y-6 pt-8 border-t border-medical-200">
              <h3 className="text-2xl font-bold text-medical-900 mb-6">Certifications</h3>
              {doctorProfile.certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                  className="card-base card-hover"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl font-light text-teal-600 flex-shrink-0">
                      🏆
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-teal-600 mb-1">
                        {cert.year}
                      </p>
                      <h4 className="font-semibold text-lg text-medical-900 mb-2">
                        {cert.name}
                      </h4>
                      <p className="text-medical-600 text-sm mb-2">
                        {cert.institution}
                      </p>
                      <p className="text-medical-600 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ResearchSection;
