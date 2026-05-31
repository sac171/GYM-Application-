import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Trophy, Clock } from "lucide-react";
import gymImg from "../assets/why choose pic.png"; // you can replace later

const points = [
  {
    icon: <Trophy size={28} />,
    title: "Professional Trainers",
    desc: "Train with certified experts who guide you at every step."
  },
  {
    icon: <Users size={28} />,
    title: "Community Support",
    desc: "Stay motivated with a strong fitness community."
  },
  {
    icon: <Clock size={28} />,
    title: "Flexible Timings",
    desc: "Workout anytime with our flexible schedules."
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Safe & Modern Equipment",
    desc: "Top quality machines with safety assurance."
  }
];

const WhyChooseUs = () => {
  return (
    <div className="bg-black text-white py-20 px-6 md:px-20">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src={gymImg}
            alt="gym"
            className="rounded-xl shadow-lg"
          />

          {/* Glow effect */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-500/20 blur-[80px] rounded-full"></div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <div>

          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold mb-8"
          >
            Why <span className="text-yellow-500">Choose Us</span>
          </motion.h2>

          <div className="space-y-6">

            {points.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="flex gap-4 p-4 rounded-lg border border-gray-800 hover:border-yellow-500 transition"
              >
                <div className="text-yellow-500">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
};

export default WhyChooseUs;