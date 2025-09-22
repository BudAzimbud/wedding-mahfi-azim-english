// src/pages/LandingPage.jsx
import config from '@/config/config';
import { formatEventDate } from '@/lib/formatEventDate';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';

const fadeInUp = {
  initial: { y: 60, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const LandingPage = ({ onOpenInvitation }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="min-h-screen relative overflow-hidden"
    style={{
      backgroundImage: 'url("/images/bg-green.png")',
    }}
  >
    {/* Decorative Background */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 bg-gradient-to-b from-white via-rose-50/30 to-white"
    />
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-rose-100/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"
    />
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
      className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-pink-100/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"
    />

    {/* Main Content */}
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="w-full max-w-md"
      >
        {/* Card Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-sm bg-white/50 p-6 sm:p-8 md:p-10 rounded-2xl border border-rose-100/50 "
        >
          <div className="flex justify-center w-full mb-6">
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              src="/images/Mahfiatun & Azim.png"
              alt="Wedding Invitation"
              className="w-[50%] h-auto rounded-xl mx-auto"
            />
          </div>

          {/* Date and Time */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col gap-4 mb-6 sm:mb-8 items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex flex-col items-center space-y-1  px-4 sm:px-6 py-2 sm:py-3 rounded-xl"
            >
              <Calendar className="w-5 h-5 text-[#5a6946]" />
              <p className="text-gray-700 font-medium">
                Thursday, 02 October 2025
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex flex-col items-center space-y-1  px-4 sm:px-6 py-2 sm:py-3 rounded-xl"
            >
              <Clock className="w-5 h-5 text-[#5a6946]" />
              <p className="text-gray-700 font-medium">
                {config.data.time}
              </p>
            </motion.div>
          </motion.div>

          {/* Couple Names */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center space-y-4"
          >
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.02 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-800 leading-tight">
                <motion.span
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  {config.data.brideName}
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="text-[#5a6946] mx-2 sm:mx-3 inline-block"
                >
                  &
                </motion.span>
                <motion.span
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  {config.data.groomName}
                </motion.span>
              </h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "6rem" }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="h-px mx-auto bg-rose-200"
              />
            </motion.div>
          </motion.div>

          {/* Open Invitation Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="mt-6 sm:mt-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenInvitation}
              className="border-[#5a6946] border-[1px] relative w-full bg-[#5a6946] hover:bg-white text-white hover:text-[#5a6946] px-6 py-3 sm:px-8 sm:py-3 rounded-xl font-medium shadow-lg transition-all duration-200"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span>Open Invitation</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  </motion.div>
);

export default LandingPage;
