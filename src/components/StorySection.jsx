import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import gymImg from "../assets/pointout person.png";

const StorySection = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-black text-white py-10 px-6 md:px-20">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT IMAGE (comes from LEFT) */}
        <motion.div
          initial={{ opacity: 0, x: -120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl"
        >
          <img
            src={gymImg}
            alt="gym"
            className="w-full h-[400px] object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Subtle zoom animation */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute inset-0"
          />
        </motion.div>

        {/* RIGHT CONTENT (comes from RIGHT) */}
        <motion.div
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
           Enter the Strength  <span className="text-yellow-500">Zone</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 mb-8"
          >
           Look inside the gym—where strength is built and limits are broken.
Step in and see the power you’re capable of.
          </motion.p>

          {/* BUTTON */}
          <motion.button
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-3 px-6 py-3 rounded-full 
            bg-yellow-500 text-black font-semibold 
            shadow-[0_0_20px_rgba(255,115,0,0.6)] 
            hover:shadow-[0_0_40px_rgba(255,115,0,0.9)] 
            transition"
          >
            <Play size={20} />
            Watch Video
          </motion.button>
        </motion.div>

      </div>

      {/* VIDEO MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative w-[90%] md:w-[700px] bg-black rounded-xl overflow-hidden"
            >

              {/* Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 text-white text-xl"
              >
                ✕
              </button>

              {/* VIDEO */}
              <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Gym Video"
                allowFullScreen
              ></iframe>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default StorySection;