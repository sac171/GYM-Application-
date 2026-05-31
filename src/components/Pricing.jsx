import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "₹999",
    features: ["Gym Access", "1 Trainer", "Basic Equipment"],
  },
  {
    name: "Pro",
    price: "₹1999",
    features: ["All Basic Features", "Personal Trainer", "Diet Plan"],
  },
  {
    name: "Premium",
    price: "₹2999",
    features: ["All Pro Features", "Advanced Equipment", "Priority Support"],
  },
];

const Pricing = () => {
  const [active, setActive] = useState(1);

  // 🔥 AUTO CHANGE EVERY 3 SEC
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % plans.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black text-white py-15    px-6 md:px-20 text-center">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-16">
        Our <span className="text-yellow-500">Pricing Plans</span>
      </h2>

      {/* Cards */}
      <div className="flex justify-center items-center gap-6 relative">

        {plans.map((plan, index) => {
          const isActive = index === active;

          return (
            <motion.div
              key={index}
              onMouseEnter={() => setActive(index)}
              animate={{
                scale: isActive ? 1.1 : 0.9,
                rotate: isActive ? 0 : index < active ? -5 : 5,
                opacity: isActive ? 1 : 0.6,
              }}
              transition={{ duration: 0.5 }}
              className={`w-[260px] md:w-[300px] p-6 rounded-2xl border 
              ${isActive ? "border-yellow-500 shadow-[0_0_30px_rgba(255,115,0,0.3)]" : "border-gray-800"}
              bg-gradient-to-b from-gray-900 to-black cursor-pointer`}
            >

              {/* Plan Name */}
              <h3 className="text-xl font-semibold mb-2">
                {plan.name}
              </h3>

              {/* Price */}
              <p className="text-3xl font-bold text-yellow-500 mb-4">
                {plan.price}
              </p>

              {/* Features */}
              <ul className="text-gray-400 text-sm space-y-2 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i}>✔ {f}</li>
                ))}
              </ul>

              {/* Button */}
              <button className={`w-full py-2 rounded-full transition font-semibold
                ${isActive 
                  ? "bg-yellow-500 text-black hover:scale-105" 
                  : "border border-gray-600 text-gray-300"}`}
              >
                Join Now
              </button>

            </motion.div>
          );
        })}

      </div>
    </div>
  );
};

export default Pricing;