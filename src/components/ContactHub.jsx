import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, User } from "lucide-react";

const ContactHub = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-black text-white py-18 flex flex-col items-center justify-center relative overflow-hidden">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-16">
        Get In <span className="text-yellow-500">Touch</span>
      </h2>

      {/* CENTER BUTTON */}
      <motion.button
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.1 }}
        className="relative z-20 px-8 py-4 rounded-full bg-yellow-500 text-black font-semibold
        shadow-[0_0_30px_rgba(255,115,0,0.7)] hover:shadow-[0_0_60px_rgba(255,115,0,1)] transition"
      >
        Join Now
      </motion.button>

      {/* FLOATING ICONS */}
      <div className="absolute w-[300px] h-[300px]">

        {/* ICON 1 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="absolute w-full h-full"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2">
            <motion.div whileHover={{ scale: 1.3 }}>
              <MapPin className="text-yellow-500" size={28} />
            </motion.div>
          </div>
        </motion.div>

        {/* ICON 2 */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          className="absolute w-full h-full"
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2">
            <motion.div whileHover={{ scale: 1.3 }}>
              <Phone className="text-yellow-500" size={28} />
            </motion.div>
          </div>
        </motion.div>

        {/* ICON 3 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
          className="absolute w-full h-full"
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
            <motion.div whileHover={{ scale: 1.3 }}>
              <Mail className="text-yellow-500" size={28} />
            </motion.div>
          </div>
        </motion.div>

        {/* ICON 4 */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
          className="absolute w-full h-full"
        >
          <div className="absolute left-0 top-1/2 -translate-y-1/2">
            <motion.div whileHover={{ scale: 1.3 }}>
              <User className="text-yellow-500" size={28} />
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >

            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-gray-900 p-8 rounded-xl w-[90%] md:w-[400px] relative"
            >

              {/* Close */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 text-white"
              >
                ✕
              </button>

              <h3 className="text-xl font-semibold mb-6">
                Join Our Gym
              </h3>

              {/* FORM */}
              <form className="space-y-4">

                <input
                  type="text"
                  placeholder="Name"
                  className="w-full p-3 rounded bg-black border border-gray-700"
                />

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 rounded bg-black border border-gray-700"
                />

                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full p-3 rounded bg-black border border-gray-700"
                />

                <select className="w-full p-3 rounded bg-black border border-gray-700">
                  <option>Select Plan</option>
                  <option>Basic</option>
                  <option>Pro</option>
                  <option>Premium</option>
                </select>

                <button className="w-full py-3 bg-yellow-500 text-black rounded font-semibold hover:scale-105 transition">
                  Submit
                </button>

              </form>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ContactHub;