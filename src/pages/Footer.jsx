import React from "react";

const socialLinks = [
  {
    name: "Twitter",
    href: "https://twitter.com/yourhandle",
    icon: (
      <svg 
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 transition-transform transform hover:scale-110 hover:text-brand-300"
        aria-hidden="true"
      >
        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5.5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/yourhandle",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 transition-transform transform hover:scale-110 hover:text-brand-300"
        aria-hidden="true"
      >
        <path d="M12 0C5.37 0 0 5.373 0 12a12 12 0 008.205 11.429c.6.11.82-.26.82-.58v-2.17c-3.34.728-4.04-1.57-4.04-1.57-.546-1.387-1.334-1.757-1.334-1.757-1.09-.74.083-.73.083-.73 1.2.084 1.835 1.23 1.835 1.23 1.07 1.83 2.8 1.3 3.49.996.11-.775.42-1.3.763-1.6-2.665-.3-5.467-1.33-5.467-5.93 0-1.31.47-2.38 1.24-3.22-.124-.303-.54-1.524.12-3.176 0 0 1-.32 3.3 1.24a11.5 11.5 0 016 0c2.3-1.56 3.3-1.24 3.3-1.24.66 1.653.25 2.875.12 3.177.77.84 1.24 1.91 1.24 3.22 0 4.6-2.8 5.63-5.47 5.93.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0024 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/yourhandle",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 transition-transform transform hover:scale-110 hover:text-brand-300"
        aria-hidden="true"
      >
        <path d="M4.98 3.5C3.339 3.5 2 4.835 2 6.47c0 1.603 1.301 2.97 2.983 2.97h.034c1.67 0 2.998-1.367 2.998-2.97C8.015 4.835 6.676 3.5 4.98 3.5zM2.5 21.5h5v-12h-5v12zm7.494-12h4.708v1.64h.065c.655-1.242 2.257-2.553 4.645-2.553 4.972 0 5.895 3.277 5.895 7.532v8.38h-5v-7.423c0-1.773-.033-4.053-2.765-4.053-2.765 0-3.188 2.163-3.188 4.006v7.47h-5v-12z" />
      </svg>
    ),
  },
];

const Footer = () => (
  <footer className="relative bg-gradient-to-tr from-brand-950 to-brand-800 text-brand-300 pt-20 pb-6 overflow-hidden select-none">
    {/* Layered Polygon Background */}
    <div className="absolute top-0 left-0 w-full h-56 pointer-events-none overflow-visible">
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="0,400 0,200 200,100 400,150 600,80 800,170 1000,110 1200,180 1400,120 1440,100 1440,400"
          fill="url(#cinnamon-gradient)"
          opacity="0.15"
        />
        <polygon
          points="0,400 0,320 300,180 600,220 900,160 1200,220 1440,180 1440,400"
          fill="url(#cinnamon-gradient)"
          opacity="0.2"
          transform="translate(40, -30)"
        />
        <defs>
          <linearGradient
            id="cinnamon-gradient"
            x1="0"
            y1="0"
            x2="100%"
            y2="100%"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#c97c22" />
            <stop offset="1" stopColor="#6a3c0b" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <div className="relative max-w-7xl mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10">
      {/* Brand & Description */}
      <div className="flex flex-col justify-between space-y-6">
        <h2 className="text-3xl font-extrabold text-brand-400 leading-snug select-text">
         e-DNA
        </h2>
        <p className="text-lg font-light leading-relaxed max-w-sm">
          Pioneering AI-driven exploration of ocean biodiversity using eDNA for sustainable planetary health.
        </p>
        <div className="flex space-x-6 px-1">
          {socialLinks.map(({ name, href, icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="text-brand-400 hover:text-brand-300 transition ease-in-out duration-300"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>

      {/* Navigation & Support */}
      <div className="grid grid-cols-2 gap-10 md:col-span-2">
        <div>
          <h3 className="mb-5 text-xl font-semibold text-brand-400">Explore</h3>
          <ul className="space-y-3">
            <li>
              <a href="#dashboard" className="hover:text-brand-300 transition">
                Dashboard
              </a>
            </li>
            <li>
              <a href="#results" className="hover:text-brand-300 transition">
                Results
              </a>
            </li>
            <li>
              <a href="#activity" className="hover:text-brand-300 transition">
                Activity
              </a>
            </li>
            <li>
              <a href="#analytics" className="hover:text-brand-300 transition">
                Analytics
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-5 text-xl font-semibold text-brand-400">Support</h3>
          <ul className="space-y-3">
            <li>
              <a href="#faq" className="hover:text-brand-300 transition">
                FAQ
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-brand-300 transition">
                Contact
              </a>
            </li>
            <li>
              <a href="#terms" className="hover:text-brand-300 transition">
                Terms of Use
              </a>
            </li>
            <li>
              <a href="#privacy" className="hover:text-brand-300 transition">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    {/* <div className="mt-14 border-t border-brand-800 pt-8 text-center text-sm text-brand-600 select-text">
      &copy; {new Date().getFullYear()} aashu.dev. All rights reserved.
    </div> */}
  </footer>
);

export default Footer;
