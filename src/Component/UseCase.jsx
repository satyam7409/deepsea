import React from "react";
import { motion } from "framer-motion";
import { Microscope, Building, Heart } from "lucide-react";

const useCases = [
  {
    icon: Microscope,
    title: "Researchers",
    subtitle: "Academic & Clinical Research",
    description:
      "Accelerate your research with powerful genetic analysis tools. Process large datasets, identify patterns, and generate insights for groundbreaking discoveries.",
    features: [
      "Batch processing",
      "Statistical analysis",
      "Data visualization",
      "Publication-ready reports",
    ],
    gradientFrom: "from-blue-500",
    gradientTo: "to-cyan-500",
    bgPattern: "bg-gradient-to-br from-blue-50 to-cyan-50",
  },
  {
    icon: Building,
    title: "Healthcare Providers",
    subtitle: "Clinics & Hospitals",
    description:
      "Enhance patient care with precision medicine. Deliver personalized treatment recommendations based on genetic profiles and risk assessments.",
    features: [
      "Clinical integration",
      "Risk assessment",
      "Treatment guidance",
      "Patient reporting",
    ],
    gradientFrom: "from-indigo-500",
    gradientTo: "to-purple-500",
    bgPattern: "bg-gradient-to-br from-indigo-50 to-purple-50",
  },
  {
    icon: Heart,
    title: "Individuals",
    subtitle: "Personal Health Insights",
    description:
      "Discover your genetic story with comprehensive health and ancestry insights. Make informed decisions about your wellness journey.",
    features: [
      "Health insights",
      "Ancestry analysis",
      "Trait predictions",
      "Lifestyle recommendations",
    ],
    gradientFrom: "from-purple-500",
    gradientTo: "to-pink-500",
    bgPattern: "bg-gradient-to-br from-purple-50 to-pink-50",
  },
];

export default function UseCases() {
  return (
    <section
      id="use-cases"
      className="py-24  relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-20 right-20 w-64 h-64 bg-indigo-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-100/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Who Benefits from{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              DNAlyzer
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From cutting-edge research to personal wellness, our platform serves
            diverse communities with tailored genetic analysis solutions.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {useCases.map((uc, i) => {
            const Icon = uc.icon;
            return (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 40, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                whileHover={{ y: -10, rotateX: 5, rotateY: 5, scale: 1.02 }}
                className="group relative"
                style={{ perspective: "1000px" }}
              >
                <div
                  className={`relative p-8 pb-10 ${uc.bgPattern} rounded-3xl border border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 backdrop-blur-sm h-full`}
                >
                  {/* Glow on hover */}
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${uc.gradientFrom} ${uc.gradientTo} opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-xl`}
                  />

                  <div className="relative">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${uc.gradientFrom} ${uc.gradientTo} p-4 mb-6 shadow-lg`}
                    >
                      <Icon className="w-full h-full text-white" />
                    </motion.div>

                    {/* Content */}
                    <div className="mb-6">
                      <h3
                        className={`text-2xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r ${uc.gradientFrom} ${uc.gradientTo} group-hover:bg-clip-text transition-all duration-200`}
                      >
                        {uc.title}
                      </h3>
                      <p className="text-sm font-medium text-gray-500 mb-4">
                        {uc.subtitle}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {uc.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="space-y-3">
                      {uc.features.map((f, j) => (
                        <motion.div
                          key={f}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.3,
                            delay: i * 0.2 + j * 0.1,
                          }}
                          className="flex items-center text-sm text-gray-700"
                        >
                          <div
                            className={`w-2 h-2 rounded-full bg-gradient-to-r ${uc.gradientFrom} ${uc.gradientTo} mr-3 shadow-sm`}
                          />
                          {f}
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={`Learn more about ${uc.title}`}
                      className={`mt-8 w-full py-3 bg-gradient-to-r ${uc.gradientFrom} ${uc.gradientTo} text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow duration-200`}
                    >
                      Learn More
                    </motion.button>
                  </div>

                  {/* Decorative corner */}
                  <div
                    className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${uc.gradientFrom} ${uc.gradientTo} opacity-5 rounded-bl-3xl`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
