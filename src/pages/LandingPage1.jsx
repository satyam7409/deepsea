import React from "react";
import Navbar from "../Component/Navbar";
import Hero from "../Component/Hero";
import Features from "../Component/Features";
import Howitworks from "../Component/Howitworks";
import UseCase from "../Component/UseCase";
import CTA from "../Component/CTA";
import Footer from "../Component/Footer";

const LandingPage1 = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-100 overflow-hidden">
      {/* 🔵 Global Background Blobs */}
      <div className="absolute inset-0 -z-10">
        {/* Top Left Blob */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl animate-pulse" />

        {/* Bottom Right Blob */}
        <div
          className="absolute bottom-40 right-20 w-96 h-96 bg-indigo-300/30 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        {/* Center Blob */}
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Content */}
      <Navbar />
      {/* <div className="border-t border-gray-300/50" /> */}

      <Hero />
      {/* <div className="border-t border-gray-300/50" /> */}

      <Features />
      {/* <div className="border-t border-gray-300/50" /> */}

      <Howitworks />
      {/* <div className="border-t border-gray-300/50" /> */}

      <UseCase />
      <div className="border-t border-gray-300/50" />

      <CTA />
      <div className="border-t border-gray-300/50" />

      <Footer />
    </div>
  );
};

export default LandingPage1;
