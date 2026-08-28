"use client";

import { motion } from "framer-motion";
import { doctorProfile } from "@/data/doctor";

const EducationTimeline = () => {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  const allItems = [
    ...doctorProfile.education,
    ...doctorProfile.training,
  ].sort((a, b) => b.year - a.year);

  return (
    <section
      id="education"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-medical-50"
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
              EDUCATION & TRAINING
            </div>
            <h2 className="section-heading text-center">Academic Journey</h2>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-8">
            {allItems.length > 0 ? (
              allItems.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative pl-8 md:pl-12 pb-8 md:pb-12 last:pb-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-0 w-6 h-6 md:w-8 md:h-8 rounded-full bg-white border-4 border-teal-500 flex items-center justify-center shadow-md">
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-teal-500" />
                  </div>

                  {/* Timeline line */}
                  {index !== allItems.length - 1 && (
                    <div className="absolute left-[11px] md:left-[15px] top-12 w-1 h-12 bg-teal-200" />
                  )}

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="card-base card-hover"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-3">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-teal-600 mb-1">
                          {item.year}
                        </p>
                        <h3 className="text-lg md:text-xl font-bold text-medical-900">
                          {"degree" in item
                            ? item.degree
                            : item.specialization}
                        </h3>
                      </div>
                    </div>
                    <p className="text-medical-600 font-medium mb-2">
                      {item.institution}
                    </p>
                    <p className="text-medical-700 leading-relaxed">
                      {"description" in item
                        ? item.description
                        : item.duration}
                    </p>
                  </motion.div>
                </motion.div>
              ))
            ) : (
              <motion.div variants={itemVariants} className="card-base text-center">
                <p className="text-medical-600">
                  Education information will be added here.
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationTimeline;
