import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { Stethoscope } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Doctors", path: "/doctors" },
    { name: "Services", path: "/services" },
    { name: "Appointments", path: "/appointments" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-lg shadow-md"
          : "bg-white"
      }`}
    >
      {/* Top Border */}
      <div className="h-1 w-full bg-emerald-600" />

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* ================= LOGO ================= */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-full border-2 border-emerald-600 flex items-center justify-center">
            <Stethoscope className="text-emerald-600" size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-emerald-700">
              MediCare
            </h1>
            <p className="text-xs text-gray-500 -mt-1">
              Healthcare Solutions
            </p>
          </div>
        </motion.div>

        {/* ================= NAV LINKS ================= */}
        <div className="hidden md:flex items-center gap-8 bg-white shadow-lg px-8 py-3 rounded-full border border-gray-100">
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              className={({ isActive }) =>
                `relative text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "text-emerald-600"
                    : "text-gray-700 hover:text-emerald-600"
                }`
              }
            >
              {({ isActive }) => (
                <div className="relative">
                  {link.name}

                  {isActive && (
                    <motion.div
                      layoutId="underline"
                      className="absolute left-0 right-0 -bottom-2 h-[3px] bg-emerald-500 rounded-full"
                    />
                  )}
                </div>
              )}
            </NavLink>
          ))}
        </div>

        {/* ================= AUTH BUTTONS ================= */}
        <div className="flex items-center gap-4">
          {/* Admin Button */}
          <button className="hidden md:flex items-center gap-2 border border-emerald-600 text-emerald-700 px-5 py-2 rounded-full font-medium hover:bg-emerald-50 transition-all duration-300">
            <Stethoscope size={16} />
            Doctor Admin
          </button>

          {/* Clerk Auth */}
          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-full font-medium shadow-md transition-all duration-300">
                Login
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <div className="scale-110">
              <UserButton afterSignOutUrl="/" />
            </div>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;