import React from "react";
import { FaTiktok, FaInstagram, FaTelegramPlane, FaWhatsapp, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-[#161B22] border-t dark:border-[#30363D] py-10 mt-10 transition-colors">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

          {/* Logo */}
          <div className="text-center md:text-left">
            <Link to="/">
              <img src={logo} alt="Burger House" className="h-16 w-auto object-contain mx-auto md:mx-0 dark:brightness-0 dark:invert" />
            </Link>
            <p className="text-gray-600 dark:text-[#8B949E] mt-3 max-w-xs mx-auto md:mx-0">
              Fresh burgers, crispy fries, and unforgettable flavors made with love.
            </p>
          </div>

          {/* Contact */}
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-3 text-gray-800 dark:text-[#F0F6FC]">Contact</h3>
            <p className="text-gray-600 dark:text-[#8B949E]">Addis Sefer, Addis Ababa</p>
            <p className="text-gray-600 dark:text-[#8B949E]">Bole Bulbula, Addis Ababa</p>
            <p className="text-gray-600 dark:text-[#8B949E]">+251-911-234-567</p>
          </div>

          {/* Social */}
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-3 text-gray-800 dark:text-[#F0F6FC]">Follow Us</h3>
            <div className="flex justify-center gap-6">
              <a href="https://tiktok.com/@burgerhouse" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-[#8B949E] hover:text-orange-500 dark:hover:text-[#58A6FF] transition transform hover:scale-110">
                <FaTiktok size={24} />
              </a>
              <a href="https://instagram.com/burgerhouse" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-[#8B949E] hover:text-orange-500 dark:hover:text-[#58A6FF] transition transform hover:scale-110">
                <FaInstagram size={24} />
              </a>
              <a href="https://t.me/burgerhouse" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-[#8B949E] hover:text-orange-500 dark:hover:text-[#58A6FF] transition transform hover:scale-110">
                <FaTelegramPlane size={24} />
              </a>
              <a href="https://wa.me/251911234567" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-[#8B949E] hover:text-green-500 transition transform hover:scale-110">
                <FaWhatsapp size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 dark:border-[#30363D] mt-10 pt-5 text-center text-sm text-gray-600 dark:text-[#8B949E]">
          <p>© {new Date().getFullYear()} Burger House. All rights reserved.</p>
          <p className="mt-1 flex items-center justify-center gap-1">Developed with <FaHeart className="text-red-500" /> by Wubet</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
