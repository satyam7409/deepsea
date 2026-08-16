import React from "react";

const PagePlaceholder = ({ currentPage }) => (
  <div className="min-h-screen flex flex-col items-center justify-center pt-28 px-4 bg-gradient-to-b from-brandCinnamon-50/10 to-brandCinnamon-950">
    <div className="text-center max-w-5xl mx-auto px-6">
      <div className="relative mb-14">
        <h1 className="text-6xl md:text-8xl font-extrabold capitalize tracking-tight leading-tight mb-8 select-none">
          <span className="bg-gradient-to-r from-brandCinnamon-300 to-brandCinnamon-500 bg-clip-text text-transparent">
            {currentPage}
          </span>
          <br />
          <span className="bg-gradient-to-r from-brandCinnamon-600 via-brandCinnamon-700 to-brandCinnamon-800 bg-clip-text text-transparent animate-gradient-flow">
            Dashboard
          </span>
        </h1>
        <div className="absolute inset-0 blur-[60px] bg-gradient-to-r from-brandCinnamon-600/30 via-brandCinnamon-700/20 to-brandCinnamon-800/30 rounded-lg -z-10" />
      </div>
      <p className="text-2xl md:text-3xl font-light text-brandCinnamon-400 mb-12 max-w-3xl mx-auto select-none">
        This premium section is under careful construction — integrating cutting-edge features and breathtaking visualizations that elevate your experience.
      </p>
      <div className="flex items-center justify-center space-x-3 text-brandCinnamon-500">
        <span className="w-3 h-3 bg-brandCinnamon-500 rounded-full animate-pulse" />
        <span className="w-3 h-3 bg-brandCinnamon-600 rounded-full animate-pulse delay-150" />
        <span className="w-3 h-3 bg-brandCinnamon-700 rounded-full animate-pulse delay-300" />
      </div>
    </div>
  </div>
);

export default PagePlaceholder;
