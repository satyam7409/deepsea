import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const NAV_ITEMS = ["Features", "How it Works", "Use Cases", "Pricing"];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full relative">
      {/* Top row with logo + auth */}
      <div className="flex justify-between items-center px-6 py-4">
        {/* Logo top-left */}
        <Link
          to="/"
          className="flex items-center gap-2 select-none"
          aria-label="DNAlyzer - Home"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center shadow text-white font-bold">
            DN
          </div>
          <span className="hidden sm:inline-block text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            DNAlyzer
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex justify-center z-40">
          <div className="flex items-center justify-center bg-blue-600/90 backdrop-blur-md text-white rounded-full shadow-lg px-4 py-4 min-w-[350px] transition-all duration-300">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="mx-4 text-sm font-medium hover:text-yellow-300 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile hamburger (only icon, right side) */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-md hover:bg-blue-100 focus:outline-none"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Auth (only desktop) */}
        <div className="hidden md:block">
          <SignedOut>
            <Link
              to="/sign-in"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow hover:from-blue-700 hover:to-indigo-700 transition"
            >
              Sign In
            </Link>
          </SignedOut>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>

      {/* Sticky centered navbar pill (hidden on mobile) */}
      {/* <div className="sticky top-20 z-30 w-full hidden md:block">
        <div className="absolute left-1/2 -translate-x-1/2 inline-flex items-center px-4 py-2 
                        bg-blue-50/80 backdrop-blur-sm rounded-full border border-blue-200/30 shadow-sm">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse" />
          <span className="text-sm font-medium text-blue-700">
            AI-Powered eDNA Analysis
          </span>
        </div>
      </div> */}

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 bg-white text-gray-700 rounded-lg shadow-lg p-4 space-y-3"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setMobileOpen(false)}
                className="block px-2 py-2 rounded-md hover:bg-gray-100"
              >
                {item}
              </a>
            ))}
            <SignedOut>
              <Link
                to="/sign-in"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 rounded-md bg-blue-600 text-white text-center font-medium"
              >
                Sign In
              </Link>
            </SignedOut>
            <SignedIn>
              <div className="flex justify-center">
                <UserButton afterSignOutUrl="/" />
              </div>
            </SignedIn>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
