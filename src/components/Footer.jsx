import React from "react";
import { FaTiktok, FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-10 mt-10 shadow-inner">
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <Link to="/">
              <img
                src={logo}
                alt="Burger House"
                className="h-16 w-auto object-contain mx-auto md:mx-0"
              />
            </Link>
            <p className="text-gray-600 mt-3 max-w-xs mx-auto md:mx-0">
              Fresh burgers, crispy fries, and unforgettable flavors made with love.
            </p>
          </div>

          {/* Contact */}
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-3">Contact</h3>
            <p className="text-gray-600">123 Main Street</p>
            <p className="text-gray-600">Anytown, USA</p>
            <p className="text-gray-600">(123) 456-7890</p>
            <p className="text-gray-600">info@burgercafe.com</p>
          </div>

          {/* Social */}
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-3">Follow Us</h3>

            <div className="flex justify-center md:justify-center gap-6">
              <a href="#" className="text-gray-600 hover:text-orange-500 transition transform hover:scale-110">
                <FaTiktok size={24} />
              </a>

              <a href="#" className="text-gray-600 hover:text-orange-500 transition transform hover:scale-110">
                <FaInstagram size={24} />
              </a>

              <a href="#" className="text-gray-600 hover:text-orange-500 transition transform hover:scale-110">
                <FaTelegramPlane size={24} />
              </a>

              <a
                href="https://wa.me/251911234567"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-green-500 transition transform hover:scale-110"
              >
                <FaWhatsapp size={24} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t mt-10 pt-5 text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Burger Cafe. All rights reserved.</p>
          <p className="mt-1">Developed with ❤️ by Wubet</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;