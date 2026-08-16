import React from "react";

const partners = [
  { name: "Marine Bio Solutions", logo: "/logo/logo2.png" },
  { name: "EcoTech Lab", logo: "/logo/logo1.png" },
  { name: "BlueGenomics", logo: "/logo/logo1.png" },
  { name: "NaturaScan", logo: "/logo/logo2.png" },
];

const securityFeatures = [
  "Data encrypted at rest & transit",
  "Cloud & on-premise options",
  "Granular access permissions",
];

const compliance = [
  { label: "GDPR Compliant", icon: "🔒" },
  { label: "EU Green Hosting", icon: "🌱" },
  { label: "GDPR Compliant", icon: "🔒" },
  { label: "EU Green Hosting", icon: "🌱" },
];

const ModernPartnerFeatureSection = () => (
  <section className="flex flex-col md:flex-row gap-10 justify-center items-start w-full py-16 px-4 md:px-12 bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950">
    {/* Left: Trusted Partners and Review */}
    <div className="max-w-sm w-full rounded-3xl shadow-2xl bg-white/80 dark:bg-brand-900/80 p-8 flex flex-col gap-10">
      {/* TRUSTED BY */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-brand-200 mb-5">
          Trusted by <span className="font-bold">marine innovators</span>
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {partners.map(({ name, logo }, i) => (
            <div
              key={name}
              className="aspect-square flex items-center justify-center 
                rounded-2xl bg-gradient-to-br from-brand-50/80 to-brand-200/40 border border-brand-400 shadow-md
                transition-transform hover:scale-105"
              aria-label={name}
            >
          <img src={logo} alt={name} className="max-h-40 w-full object-contain overflow-auto rounded-2xl" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      {/* REVIEW */}
      <div>
        <span className="inline-flex items-center text-xs font-bold tracking-wider uppercase text-brand-400 mb-2">
          ★ Customer Voice
        </span>
        <h4 className="text-lg font-bold text-gray-900 dark:text-brand-100 leading-snug mb-1">
          Delivering clarity in marine data
        </h4>
        <blockquote className="text-gray-600 dark:text-brand-200 text-base leading-relaxed mt-2">
          “This platform supercharged our biodiversity reports with fast, reliable, and visually engaging AI results from raw eDNA samples.” <br />
          <span className="text-xs text-brand-400">- Dr. A. Marine, Ocean Insights Group</span>
        </blockquote>
      </div>
    </div>

    {/* Right: Platform Security & Compliance */}
    <div className="flex-1 w-full min-w-[300px] max-w-md rounded-3xl shadow-2xl bg-gradient-to-br from-brand-800 via-brand-900 to-brand-800 p-8 flex flex-col gap-8 text-white">
      {/* CTA */}
      <div className="mb-3">
        <h3 className="mb-3 text-lg font-semibold leading-snug">
          Power your <span className="font-bold text-brand-200">ecosystem analytics</span>
        </h3>
        <button className="mb-7 px-7 py-3 text-brand-900 text-lg font-bold rounded-full bg-gradient-to-r from-brand-200 to-brand-400 hover:from-brand-400 hover:to-brand-600 shadow-xl transition focus:outline-none hover:scale-105">
          Request a Demo
        </button>
      </div>
      {/* Security */}
      <div>
        <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-brand-300 mb-2">
          ◉ Data Security
        </span>
        <h4 className="text-xl font-bold mb-3 leading-tight text-brandCinnamon-50">
          Secure, Flexible, Compliant
        </h4>
        <ul className="space-y-2 text-brand-200 text-base mb-4">
          {securityFeatures.map((f, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500" />
              {f}
            </li>
          ))}
        </ul>
      </div>
      {/* Compliance */}
      <div className="grid grid-cols-2 gap-4">
        {compliance.map(({ label, icon }, index) => (
          <div
            key={`${label}-${index}`}
            className="rounded-xl bg-gradient-to-br from-brand-700/70 to-brand-900/80 border border-brand-500 flex flex-col justify-center items-center py-6 font-semibold text-brand-200 shadow-md"
          >
            <span className="text-2xl mb-1">{icon}</span>
            {label}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ModernPartnerFeatureSection;
