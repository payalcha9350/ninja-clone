import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-10 top-0 left-0">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-orange-600">Coding Ninjas</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          <a href="/" className="hover:text-orange-600">Home</a>
          <a href="/courses" className="hover:text-orange-600">Courses</a>
          <a href="/bootcamp" className="hover:text-orange-600">Job Bootcamp</a>
          <a href="/about" className="hover:text-orange-600">About</a>
          <a href="/contact" className="hover:text-orange-600">Contact</a>

          {/* Login & Signup Buttons */}
          <div className="flex space-x-4">
            <a
              href="/login"
              className="px-4 py-2 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition"
            >
              Login
            </a>
            <a
              href="/signup"
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
            >
              Signup
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <ul className="md:hidden bg-white shadow-md p-4 space-y-4 text-gray-700 font-medium">
          <li><a href="/" className="block hover:text-orange-600">Home</a></li>
          <li><a href="/courses" className="block hover:text-orange-600">Courses</a></li>
          <li><a href="/bootcamp" className="block hover:text-orange-600">Job Bootcamp</a></li>
          <li><a href="/about" className="block hover:text-orange-600">About</a></li>
          <li><a href="/contact" className="block hover:text-orange-600">Contact</a></li>

          {/* Login & Signup Buttons for mobile */}
          <div className="flex flex-col space-y-3 pt-3">
            <a
              href="/login"
              className="text-center px-4 py-2 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition"
            >
              Login
            </a>
            <a
              href="/signup"
              className="text-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
            >
              Signup
            </a>
          </div>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
