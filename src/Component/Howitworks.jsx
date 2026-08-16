import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Cpu, BarChart3, FileText } from "lucide-react";


const images = [
  "/img11.svg", 
  "/img22.svg",
  "img11.svg",
  "img22.svg",
];

const steps = [
  {
    icon: Upload,
    title: "Upload Sample",
    description:
      "Securely upload your genetic data or DNA sample information through our encrypted platform.",
    color: "from-indigo-500 to-purple-500",
    image: images[0],
  },
  {
    icon: Cpu,
    title: "AI Analysis",
    description:
      "Our advanced AI algorithms process your genetic markers against comprehensive databases.",
    color: "from-purple-500 to-pink-500",
    image: images[1],
  },
  {
    icon: BarChart3,
    title: "Generate Insights",
    description:
      "Machine learning models identify patterns and generate personalized health insights.",
    color: "from-pink-500 to-red-500",
    image: images[2],
  },
  {
    icon: FileText,
    title: "Detailed Report",
    description:
      "Receive a comprehensive report with actionable recommendations and genetic insights.",
    color: "from-red-500 to-orange-500",
    image: images[3],
  },
];

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="how-it-works" className="py-20 ">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-archivo text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900">
            How{" "}
            <span className="font-archivo bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              It Works
            </span>
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Get started with your genetic analysis in just four simple steps.
            Our streamlined process makes it easy to unlock your genetic
            potential.
          </p>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:grid grid-cols-2 gap-10 items-center">
          {/* Left: Image area */}
          <AnimatePresence mode="wait">
            <motion.img
              key={activeIndex}
              src={steps[activeIndex].image}
              alt={steps[activeIndex].title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-full h-[480px] object-contain"
              draggable={false}
            />
          </AnimatePresence>

          {/* Right: Steps */}
          <div className="flex flex-col justify-center space-y-2">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <button
                  key={step.title}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  className="group flex items-start space-x-6 text-left cursor-pointer transition-all duration-300 rounded-2xl p-5 hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 hover:shadow-lg"
                  aria-current={i === activeIndex ? "step" : undefined}
                >
                  <div
                    className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold leading-snug text-gray-900 transition-colors duration-300 group-hover:text-indigo-700">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-gray-700 text-base max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile layout */}
        <div className="lg:hidden flex flex-col space-y-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="bg-white rounded-2xl shadow-md p-2 flex flex-col space-y-2 transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="flex items-center space-x-5">
                  <div
                    className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-md`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-700 text-sm mt-1">{step.description}</p>
                  </div>
                  <div className="ml-auto text-indigo-600 font-bold text-2xl select-none">
                    {i + 1}
                  </div>
                </div>
                {/* Image removed from mobile view */}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
