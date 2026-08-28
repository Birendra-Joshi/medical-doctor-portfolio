"use client";

import { motion } from "framer-motion";
import { Stethoscope, Heart, Activity, Brain, Leaf, Users } from "lucide-react";
import { doctorProfile } from "@/data/doctor";

const iconMap: Record<string, React.ReactNode> = {
  stethoscope: <Stethoscope className="w-6 h-6" />,
  heart: <Heart className="w-6 h-6" />,
  activity: <Activity className="w-6 h-6" />,
  brain: <Brain className="w-6 h-6" />,
  leaf: <Leaf className="w-6 h-6" />,
  users: <Users className="w-6 h-6" />,
};

const ClinicalInterests = () => {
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

  const interests = doctorProfile.clinicalInterests.length > 0
    ? doctorProfile.clinicalInterests
    : [
        {
          title: "[Clinical Interest 1]",
          description: "[Description of clinical interest]",
          icon: "stethoscope",
        },
        {
          title: "[Clinical Interest 2]",
          description: "[Description of clinical interest]",
          icon: "heart",
        },
        {
          title: "[Clinical Interest 3]",
          description: "[Description of clinical interest]",
          icon: "activity",
        },
      ];

  return (
    <section
      id="clinical-interests"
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
              CLINICAL INTERESTS
            </div>
            <h2 className="section-heading text-center">
              Areas of Medical Focus
            </h2>
          </motion.div>

          {/* Cards Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {interests.map((interest, index) => {
              const isPlaceholder = interest.title.startsWith("[");
              const icon = iconMap[interest.icon] || iconMap.stethoscope;

              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="card-base card-hover group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 border border-teal-200 group-hover:bg-teal-100 transition-colors duration-300 text-teal-600">
                        {icon}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-semibold text-lg text-medical-900 mb-2 ${
                        isPlaceholder ? "text-medical-400" : ""
                      }`}>
                        {interest.title}
                      </h3>
                      <p className="text-medical-600 text-sm leading-relaxed">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClinicalInterests;
