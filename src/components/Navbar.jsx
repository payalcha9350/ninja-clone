import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-10 top-0 left-0">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-orange-600">Coding Ninjas</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-orange-600">Home</Link>
          <Link to="/courses" className="hover:text-orange-600">Courses</Link>
          <Link to="/jobbootcamp" className="hover:text-orange-600">Job Bootcamp</Link>
          <Link to="/about" className="hover:text-orange-600">About</Link>
          <Link to="/contact" className="hover:text-orange-600">Contact</Link>
          <Link to="/certificate" className="hover:text-orange-600">Certificate</Link>

          {/* Login & Signup Buttons */}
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
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/courses" onClick={() => setOpen(false)}>Courses</Link>
          <Link to="/jobbootcamp" onClick={() => setOpen(false)}>Job Bootcamp</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link to="/certificate" onClick={() => setOpen(false)}>Certificate</Link>

          {/* Login & Signup Buttons for Mobile */}
          <div className="flex flex-col space-y-3 pt-3">
            <Link
              to="/login"
              className="text-center px-4 py-2 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="text-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
              onClick={() => setOpen(false)}
            >
              Signup
            </Link>
          </div>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
