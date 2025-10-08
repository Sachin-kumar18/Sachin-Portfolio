import React, { useState, useEffect } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaBars,
  FaXmark,
} from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getNavLinkClass = ({ isActive }) =>
    `relative pb-2 transition duration-300 
   after:content-[""] after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:bg-teal-500 after:transition-all after:duration-300
   ${
     isActive
       ? "text-teal-500 after:w-1/2"
       : "text-gray-600 hover:text-teal-400 after:w-0 hover:after:w-1/2"
   }`;

  return (
    <header className="sticky top-0 z-50 py-4 bg-amber-50 shadow-sm transition-all duration-300">
      <div className="flex items-center justify-between mx-4 sm:mx-6 md:mx-10 lg:mx-16">
        {/* Logo */}
        <Link
          to="/"
          className="uppercase font-['Raleway'] text-[26px] sm:text-[28px] md:text-[30px] font-light tracking-wide"
        >
          Sachin
        </Link>

        {/* Desktop/Tablet Nav (visible ≥ md) */}
        <nav className="hidden md:flex md:space-x-6 lg:space-x-10 font-nav-font text-[15px] md:text-[16px]">
          <NavLink to="/" className={getNavLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={getNavLinkClass}>
            About
          </NavLink>
          <NavLink to="/resume" className={getNavLinkClass}>
            Resume
          </NavLink>
          <NavLink to="/projects" className={getNavLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={getNavLinkClass}>
            Contacts
          </NavLink>
        </nav>

        {/* Icons + Hamburger (visible below md) */}
        <div className="flex items-center space-x-4 text-gray-600">
          <a href="#">
            <FaXTwitter className="size-4 sm:size-5 hover:text-teal-500 transition" />
          </a>
          <a href="#">
            <FaFacebook className="size-4 sm:size-5 hover:text-teal-500 transition" />
          </a>
          <a href="#">
            <FaInstagram className="size-4 sm:size-5 hover:text-teal-500 transition" />
          </a>
          <a href="#">
            <FaLinkedin className="size-4 sm:size-5 hover:text-teal-500 transition" />
          </a>

          {/* Hamburger toggle (visible only below md) */}
          <button
            className="md:hidden ml-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <FaXmark className="size-6" />
            ) : (
              <FaBars className="size-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu (active below md) */}
      {isMenuOpen && (
        <div className="md:hidden bg-amber-50 border-t border-gray-200 animate-slideDown">
          <nav className="flex flex-col items-center space-y-4 py-4 text-gray-700">
            <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" onClick={() => setIsMenuOpen(false)}>
              About
            </NavLink>
            <NavLink to="/resume" onClick={() => setIsMenuOpen(false)}>
              Resume
            </NavLink>
            <NavLink to="/projects" onClick={() => setIsMenuOpen(false)}>
              Projects
            </NavLink>
            <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>
              Contacts
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
