import React from "react";
import { 
  FaPhone, 
  FaWhatsapp, 
  FaTelegram, 
  FaInstagram, 
  FaTiktok,
  FaMapMarkerAlt,
  FaClock,
  FaEnvelope,
  FaUser,
  FaPaperPlane,
  FaDirections,
  FaFacebookMessenger
} from "react-icons/fa";
import { MdLocationOn, MdEmail, MdSubject } from "react-icons/md";
import { IoMdCall, IoIosSend } from "react-icons/io";
import { HiLocationMarker } from "react-icons/hi";
import { BiMap, BiTime, BiPhone } from "react-icons/bi";

const Contact = () => {
  const locations = [
    {
      id: 1,
      name: "Addis Sefer",
      address: "Addis Sefer, near Total Gas Station, Addis Ababa, Ethiopia",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.7636!3d9.0150!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e2b2b2b2b%3A0x123456789!2sAddis%20Sefer!5e0!3m2!1sen!2set!4v1234567890!5m2!1sen!2set",
      directions: "https://maps.google.com/?q=Addis+Sefer+Addis+Ababa",
      workingHours: "11:00 AM - 10:00 PM",
      phone: "+251-911-234-567"
    },
    {
      id: 2,
      name: "Bole Bulbula 40/60",
      address: "Bole Bulbula, near 40/60 Condominium, Addis Ababa, Ethiopia",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.7925!3d8.9876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e2b2b2b2b%3A0x123456789!2sBole%20Bulbula!5e0!3m2!1sen!2set!4v1234567890!5m2!1sen!2set",
      directions: "https://maps.google.com/?q=Bole+Bulbula+40/60+Addis+Ababa",
      workingHours: "11:00 AM - 11:00 PM",
      phone: "+251-911-234-568"
    }
  ];

  const socialLinks = [
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      color: "bg-green-500 hover:bg-green-600",
      url: "https://wa.me/251920291497",
      username: "@wubet"
    },
    {
      name: "Telegram",
      icon: FaTelegram,
      color: "bg-blue-500 hover:bg-blue-600",
      url: "https://t.me/wu_ba54",
      username: "@wu_ba54"
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      color: "bg-pink-600 hover:bg-pink-700",
      url: "https://instagram.com/wubet580",
      username: "@wubet580"
    },
    {
      name: "TikTok",
      icon: FaTiktok,
      color: "bg-black hover:bg-gray-800",
      url: "https://tiktok.com/@wubet34",
      username: "@wubet34"
    }
  ];

  const handleWhatsApp = () => {
    window.open("https://wa.me/251920291497?text=Hello%2C%20I%20want%20to%20order%20from%20Burger%20House", "_blank");
  };

  const handleCall = (phoneNumber) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <main className="bg-gray-50 dark:bg-[#0D1117] min-h-screen transition-colors">
      {/* Hero Section */}
     

      <div className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-[#F0F6FC] mb-4">Contact Us</h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
          <p className="text-xl text-gray-600 dark:text-[#8B949E] max-w-2xl mx-auto mt-4">
            We'd love to hear from you!
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Contact Info & Social Media */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Contact Card */}
            <div className="bg-white dark:bg-[#161B22] rounded-xl shadow-md p-6 transition-colors">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-[#F0F6FC] mb-4 flex items-center gap-2">
                <IoMdCall className="text-orange-500" /> Quick Contact
              </h2>
              
              {/* Phone */}
              <div className="mb-4 pb-4 border-b dark:border-[#30363D]">
                <div className="flex items-center gap-3 mb-2">
                  <FaPhone className="text-orange-500 text-xl" />
                  <h3 className="font-semibold text-gray-800 dark:text-[#F0F6FC]">Phone</h3>
                </div>
                <div className="space-y-2">
                  <button 
                    onClick={() => handleCall("251911234567")}
                    className="block text-orange-600 hover:text-orange-700 w-full text-left flex items-center gap-2"
                  >
                    <BiPhone className="text-sm" /> Addis Sefer: +251-9202-914-97
                  </button>
                  <button 
                    onClick={() => handleCall("251911234568")}
                    className="block text-orange-600 hover:text-orange-700 w-full text-left flex items-center gap-2"
                  >
                    <BiPhone className="text-sm" /> Bole Bulbula: +251-9202-914-97
                  </button>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <FaFacebookMessenger className="text-orange-500 text-xl" />
                  <h3 className="font-semibold text-gray-800 dark:text-[#F0F6FC]">Follow Us</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${social.color} text-white p-3 rounded-lg flex items-center justify-center gap-2 transition transform hover:scale-105`}
                    >
                      <social.icon className="text-xl" />
                      <span className="font-semibold">{social.name}</span>
                    </a>
                  ))}
                </div>
                <div className="mt-4 space-y-2">
                  {socialLinks.map((social) => (
                    <p key={social.name} className="text-sm text-gray-600 dark:text-[#8B949E] flex items-center gap-2">
                      <social.icon className="text-gray-500 dark:text-[#8B949E]" /> {social.name}: {social.username}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp Order Card */}
            <div className="bg-green-50 dark:bg-[#161B22] rounded-xl shadow-md p-6 border border-green-200 dark:border-[#30363D]">
              <div className="text-center">
                <FaWhatsapp className="text-5xl text-green-500 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-gray-800 dark:text-[#F0F6FC] mb-2">Order on WhatsApp</h3>
                <p className="text-gray-600 dark:text-[#8B949E] mb-4">Quick & Easy ordering via WhatsApp</p>
                <button
                  onClick={handleWhatsApp}
                  className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition font-semibold w-full flex items-center justify-center gap-2"
                >
                  <FaWhatsapp /> Chat on WhatsApp →
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Location Maps */}
          <div className="lg:col-span-2 space-y-8">
            {locations.map((location) => (
              <div key={location.id} className="bg-white dark:bg-[#161B22] rounded-xl shadow-md overflow-hidden transition-colors">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 dark:text-[#F0F6FC] flex items-center gap-2">
                        <HiLocationMarker className="text-orange-500" /> {location.name}
                      </h2>
                      <p className="text-gray-600 dark:text-[#8B949E] mt-1 flex items-center gap-2">
                        <MdLocationOn className="text-gray-400" /> {location.address}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500 dark:text-[#8B949E] flex items-center gap-1">
                        <BiTime /> {location.workingHours}
                      </p>
                      <p className="text-sm text-orange-600 mt-1 flex items-center gap-1 justify-end">
                        <FaPhone className="text-xs" /> {location.phone}
                      </p>
                    </div>
                  </div>
                  
                  {/* Map Embed */}
                  <div className="rounded-lg overflow-hidden mb-4 h-64">
                    <iframe
                      src={location.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map of ${location.name}`}
                    ></iframe>
                  </div>
                  
                  {/* Directions Button */}
                  <a
                    href={location.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
                  >
                    <FaDirections /> Get Directions
                  </a>
                </div>
              </div>
            ))}

            {/* Business Hours */}
            <div className="bg-white dark:bg-[#161B22] rounded-xl shadow-md p-6 transition-colors">
              <h3 className="text-xl font-bold text-gray-800 dark:text-[#F0F6FC] mb-4 flex items-center gap-2">
                <FaClock className="text-orange-500" /> Business Hours
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-gray-700 dark:text-[#F0F6FC] flex items-center gap-2">
                    <HiLocationMarker className="text-orange-500" /> Addis Sefer
                  </p>
                  <p className="text-gray-600 dark:text-[#8B949E]">Monday - Sunday: 11:00 AM - 10:00 PM</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 dark:text-[#F0F6FC] flex items-center gap-2">
                    <HiLocationMarker className="text-orange-500" /> Bole Bulbula
                  </p>
                  <p className="text-gray-600 dark:text-[#8B949E]">Monday - Sunday: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        {/* <div className="mt-12 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
            <MdEmail className="text-orange-500" /> Send Us a Message
          </h2>
          <form className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <FaUser className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="relative">
                <MdEmail className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>
            <div className="mb-4 relative">
              <MdSubject className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Subject"
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-orange-500"
              />
            </div>
            <div className="mb-4">
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition font-semibold flex items-center justify-center gap-2"
            >
              <IoIosSend /> Send Message
            </button>
          </form>
        </div> */}
      </div>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition transform hover:scale-110 z-50 flex items-center gap-2 group"
      >
        <FaWhatsapp className="text-2xl" />
        <span className="hidden group-hover:inline text-sm font-semibold">Order on WhatsApp</span>
      </button>
    </main>
  );
};

export default Contact;