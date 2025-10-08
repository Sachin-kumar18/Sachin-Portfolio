import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-center py-6 mt-8">
      <p className="text-gray-600">
        © Copyright <strong className="px-1">Sachin</strong> All Rights Reserved
      </p>
      <div className="flex justify-center space-x-6 mt-4 text-gray-600">
        <a href="#"><FaXTwitter /></a>
        <a href="#"><FaFacebook /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaLinkedin /></a>
      </div>
    </footer>
  );
};

export default Footer;
