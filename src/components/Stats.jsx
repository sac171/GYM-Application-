import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Custom hook to count up natively without third-party errors
const useCountUpNative = (endValue, duration = 2) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    // Detect when the card is scrolled into view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseInt(endValue, 10);
    const totalFrames = duration * 60; // 60fps
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      // Ease-out calculation for smooth ending
      const progress = frame / totalFrames;
      const easedProgress = 1 - Math.pow(1 - progress, 3); 
      
      const currentCount = Math.floor(easedProgress * end);
      
      setCount(currentCount);

      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(counter);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isVisible, endValue, duration]);

  return { count, elementRef };
};

// Counter component using the hook
const Counter = ({ value }) => {
  const { count, elementRef } = useCountUpNative(value, 2);
  return <span ref={elementRef}>{count}</span>;
};

const stats = [
  { value: 500, suffix: "+", label: "Active Members" },
  { value: 120, suffix: "+", label: "Transformations" },
  { value: 15, suffix: "+", label: "Expert Trainers" },
  { value: 98, suffix: "%", label: "Success Rate" },
];

const Stats = () => {
  return (
    <div className="bg-black text-white py-20 px-6 md:px-20">

      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold">
          Our <span className="text-yellow-500">Results</span>
        </h2>
        <p className="text-gray-400 mt-3 text-sm">
          Real people. Real transformations.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="relative p-6 rounded-xl border border-gray-800 text-center group hover:-translate-y-2 transition duration-300"
          >

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-xl bg-yellow-500/0 group-hover:bg-yellow-500/5 transition"></div>

            {/* Number */}
            <h3 className="text-3xl md:text-4xl font-bold text-yellow-500">
              <Counter value={item.value} />
              {item.suffix}
            </h3>

            {/* Label */}
            <p className="text-gray-400 mt-2 text-sm">
              {item.label}
            </p>

          </motion.div>
        ))}

      </div>
    </div>
  );
};

export default Stats;
