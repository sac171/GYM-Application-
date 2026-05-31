import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/hero.png";

const Hero = () => {
  return (
    <div className="relative h-screen bg-black text-white overflow-hidden">

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black z-0"></div>

      {/* GOLD GLOW (like reference) */}
      <div className="absolute w-[600px] h-[600px]rounded-full top-[-150px] left-[-150px] z-0"></div>

      {/* NAVBAR */}
      <div className="relative z-20 flex justify-between items-center px-10 py-6">
        <h1 className="text-lg font-semibold tracking-widest">PAVILION</h1>

      <ul className="hidden md:flex gap-10 text-sm tracking-wide text-gray-300">
  {["HOME", "ABOUT", "WORK", "CONTACT"].map((item, i) => (
    <li key={i}>
      <a
        href={`#${item.toLowerCase()}`}
        className="cursor-pointer hover:text-yellow-400 transition"
      >
        {item}
      </a>
    </li>
  ))}
</ul>

        <button className="bg-yellow-500 text-black px-5 py-2 rounded-full text-sm font-semibold hover:scale-105 transition">
          PACKAGES
        </button>
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-20 flex flex-col justify-center items-center text-center h-full px-4">

        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gray-400 tracking-widest text-sm"
        >
          THE RESET BUTTON
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-3xl md:text-5xl font-bold mt-4"
        >
          YOU HAVE BEEN WAITING FOR
        </motion.h1>

        {/* BUTTONS */}
        <div className="flex gap-6 mt-8">
          <button className="border border-gray-400 px-6 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
            NUTRITION GUIDE →
          </button>

          <button className="border border-gray-400 px-6 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
            POWER RESET →
          </button>
        </div>
      </div>

      {/* HERO IMAGE (NOW BEHIND TEXT) */}
      <motion.img
        src={heroImg}
        alt="gym"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 0.85, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute bottom-0 left-0 w-full h-[85%] object-cover z-10 opacity-90 pointer-events-none"
      />

      {/* BOTTOM MENU */}
      <div className="absolute bottom-6 w-full flex justify-between px-10 text-sm text-gray-400 z-20">
        <div className="flex gap-6">
          <span>START TRAINING</span>
          <span>TRAININGS</span>
          <span>GALLERY</span>
          <span>WORKOUTS</span>
          <span>COLLECTIONS</span>
        </div>

        <div className="flex gap-4">
          <span>FB</span>
          <span>TW</span>
          <span>IG</span>
        </div>
      </div>

    </div>
  );
};

export default Hero;