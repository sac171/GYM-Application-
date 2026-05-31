import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import img1 from "../assets/strength pic.png";
import img2 from "../assets/fat loss.png";
import img3 from "../assets/gym girl.png";

const programs = [
  {
    title: "Strength Training",
    desc: "Build muscle and increase power with structured workouts.",
    img: img1,
  },
  {
    title: "Fat Loss",
    desc: "Burn fat with high intensity and smart routines.",
    img: img2,
  },
  {
    title: "CrossFit",
    desc: "Functional training with high energy performance.",
    img: img3,
  },
];

const ProgramsSplit = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // 🔥 AUTO CHANGE EVERY 2 SEC
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % programs.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const active = programs[activeIndex];

  return (
    <div className="bg-black text-white py-20 px-6 md:px-20">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-12">
        Our <span className="text-yellow-500">Programs</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div className="space-y-6">
          {programs.map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              className={`cursor-pointer p-4 border-b border-gray-800 transition duration-300 ${
                activeIndex === index
                  ? "text-yellow-500 scale-105"
                  : "text-gray-400"
              }`}
            >
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="text-sm mt-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[400px] w-full overflow-hidden rounded-xl flex items-center justify-center bg-black">

          <AnimatePresence mode="wait">
            <motion.img
              key={active.img}
              src={active.img}
              alt=""
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full h-full object-contain"
            />
          </AnimatePresence>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Text on image */}
          <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl font-bold">
              {active.title}
            </h3>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProgramsSplit;   