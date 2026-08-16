import React from "react";
import { motion } from "framer-motion";
import { Zap, Shield, Brain, Clock, Target, Users } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description:
      "Advanced machine learning algorithms process your genetic data with unprecedented accuracy and speed.",
    color: "from-blue-400 to-indigo-500",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "Your genetic data is encrypted and never shared. Complete control over your most personal information.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Get comprehensive results in minutes, not weeks. Our optimized pipeline delivers instant insights.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Target,
    title: "Precision Reports",
    description:
      "Detailed, actionable insights tailored to your unique genetic profile with clinical-grade accuracy.",
    color: "from-pink-500 to-red-500",
  },
  {
    icon: Clock,
    title: "Real-time Updates",
    description:
      "Stay informed with live progress tracking and instant notifications throughout the analysis process.",
    color: "from-red-500 to-orange-400",
  },
  {
    icon: Users,
    title: "Expert Support",
    description:
      "Access to genetic counselors and bioinformatics experts for personalized guidance and support.",
    color: "from-orange-400 to-yellow-400",
  },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.15, ease: "easeOut" },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-0 ">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rounded background container */}
        <div className="bg-black rounded-3xl shadow-lg p-8 max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="font-archivo text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Next-Generation{" "}
              <span className="font-archivo bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                Genetic Analysis
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Experience the future of genetic analysis with cutting-edge AI
              technology that delivers unmatched accuracy and insights.
            </p>
          </motion.div>

          {/* Feature Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="relative bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                >
                  {/* Icon Container */}
                  <div
                    className={`w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-black mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-black leading-relaxed">{feature.description}</p>

                  {/* Subtle Accent Circle */}
                  <div
                    className={`absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br ${feature.color} opacity-20 blur-3xl pointer-events-none`}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
