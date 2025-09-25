import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="bg-transparent relative top-0 z-50 mt-6 mb-6 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Desktop Menu */}
          <div className="hidden md:flex justify-center items-center gap-6 lg:gap-50 text-lg lg:text-2xl text-[#C70039] font-bold">
            <Link to={"/about"} className="hover:text-red-700 transition-colors duration-200">About</Link>
            <Link to={"/services"} className="hover:text-red-700 transition-colors duration-200">Our Services</Link>
            <Link to={"/"} className="hover:text-red-700 transition-colors duration-200">Saarthi</Link>
            <Link to={"/contact"} className="hover:text-red-700 transition-colors duration-200">Contact Us</Link>
            <Link to="/login" className="hover:text-red-700 transition-colors duration-200">Login</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex justify-between items-center">
            <Link to={"/"} className="text-xl font-bold text-[#C70039]">Saarthi</Link>
            <button 
              onClick={toggleMenu}
              className="text-[#C70039] focus:outline-none focus:ring-2 focus:ring-[#C70039] p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4">
              <div className="flex flex-col space-y-3 text-center">
                <Link 
                  to={"/"} 
                  className="text-[#C70039] font-semibold py-2 hover:text-red-700 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  to={"/about"} 
                  className="text-[#C70039] font-semibold py-2 hover:text-red-700 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
                <Link 
                  to={"/services"} 
                  className="text-[#C70039] font-semibold py-2 hover:text-red-700 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Our Services
                </Link>
                <Link 
                  to={"/contact"} 
                  className="text-[#C70039] font-semibold py-2 hover:text-red-700 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </Link>
                <Link 
                  to="/login" 
                  className="text-[#C70039] font-semibold py-2 hover:text-red-700 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
