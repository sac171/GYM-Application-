import React from "react";
import { motion } from "framer-motion";

// ✅ React Icons
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail } from "react-icons/hi";

const Footer = () => {
  return (
    <div className="bg-black text-white py-10 px-6 md:px-20 overflow-hidden">

      {/* TOP ROW */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">

        {/* LOGO */}
        <h2 className="text-xl font-bold tracking-widest">
          PAVILION
        </h2>

     
      </div>

      {/* CONTACT ROW */}
      <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 text-sm text-gray-400 mb-6">

        <div className="flex items-center gap-2 hover:text-orange-500 transition">
          <HiOutlineLocationMarker size={18} />
          <span>Location</span>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 transition">
          <HiOutlinePhone size={18} />
          <span>+91 9876543210</span>
        </div>

        <div className="flex items-center gap-2 hover:text-orange-500 transition">
          <HiOutlineMail size={18} />
          <span>gym@email.com</span>
        </div>

        {/* SOCIAL */}
        <div className="flex gap-4">
          {[FaInstagram, FaFacebookF, FaTwitter].map((Icon, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="cursor-pointer text-gray-400 hover:text-orange-500 transition"
            >
              <Icon size={18} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔥 MAGNETIC LINE + CTA */}
      <div className="relative flex items-center justify-center mb-6">

        {/* BASE LINE */}
        <div className="absolute w-full h-[2px] bg-gray-800"></div>

        {/* MOVING GLOW LINE */}
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          className="absolute w-1/3 h-[2px] bg-orange-500 blur-sm"
        />

        {/* CTA BUTTON */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="relative z-10 px-6 py-2 rounded-full bg-orange-500 text-black text-sm font-semibold
          shadow-[0_0_20px_rgba(255,115,0,0.6)] hover:shadow-[0_0_40px_rgba(255,115,0,1)] transition"
        >
          Yeeah...!
        </motion.button>
      </div>

      {/* BOTTOM */}
      <div className="text-center text-xs text-gray-500">
        © 2026 Pavilion Gym. All rights reserved.
      </div>

    </div>
  );
};

export default Footer;