import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  BookOpen,
  Briefcase,
  Info,
  Phone,
  Award,
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/", icon: <Home size={18} /> },
    { name: "Courses", path: "/courses", icon: <BookOpen size={18} /> },
    { name: "Job Bootcamp", path: "/jobbootcamp", icon: <Briefcase size={18} /> },
    { name: "About", path: "/about", icon: <Info size={18} /> },
    { name: "Contact", path: "/contact", icon: <Phone size={18} /> },
    { name: "Certificate", path: "/certificate", icon: <Award size={18} /> },
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full z-10 top-0 left-0">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-orange-600">Coding Ninjas</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          {menuItems.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              className="hover:text-orange-600 flex items-center gap-1 transition duration-200"
            >
              {item.icon}
              {item.name}
            </Link>
          ))}

          <div className="flex space-x-4">
            <Link
              to="/login"
              className="px-4 py-2 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
            >
              Signup
            </Link>
          </div>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-gray-700 hover:text-orange-600 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Creative Animated Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-md shadow-lg border-t border-gray-200"
          >
            <div className="flex flex-col items-center py-4 space-y-3">
              {menuItems.map((item, i) => (
                <Link
                  key={i}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 px-5 py-2 w-11/12 rounded-xl bg-gray-100 hover:bg-orange-600 hover:text-white transition duration-300"
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              ))}

              {/* Login & Signup */}
              <div className="flex justify-center space-x-3 pt-3 w-full">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="w-5/12 text-center px-4 py-2 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="w-5/12 text-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition duration-300"
                >
                  Signup
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
