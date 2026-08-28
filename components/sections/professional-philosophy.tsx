"use client";

import { motion } from "framer-motion";

const ProfessionalPhilosophy = () => {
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

  const principles = [
    {
      title: "Listen",
      description: "Understand the patient's concerns with empathy and attention.",
    },
    {
      title: "Understand",
      description: "Communicate medical information clearly and comprehensively.",
    },
    {
      title: "Care",
      description:
        "Approach healthcare with compassion and evidence-based thinking.",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-medical-50 via-white to-teal-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          {/* Quote Section */}
          <motion.div variants={itemVariants} className="text-center space-y-6">
            <blockquote className="text-3xl md:text-4xl lg:text-5xl font-light text-medical-900 leading-tight italic max-w-4xl mx-auto">
              "Medicine is not only about treating illness. It is also about
              listening, understanding, and caring."
            </blockquote>
            <p className="text-medical-600 text-base md:text-lg">
              Core principles guiding professional practice
            </p>
          </motion.div>

          {/* Principles Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6"
          >
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 rounded-lg bg-white border border-medical-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mx-auto border-2 border-teal-500">
                    <span className="font-bold text-teal-600 text-lg">
                      {index + 1}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-medical-900 mb-3">
                  {principle.title}
                </h3>
                <p className="text-medical-600 leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProfessionalPhilosophy;
