import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-gray-900 text-white pt-32 pb-20 text-center overflow-hidden">
      <motion.h1
        className="text-5xl font-extrabold mb-6 leading-tight"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Get the <span className="text-orange-500">tech career</span> you deserve. <br /> Faster.
      </motion.h1>

      <motion.p
        className="text-gray-300 text-lg mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Learn coding with structured courses, expert mentors, and real projects 🚀
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg text-lg shadow-md"
      >
        Explore Offerings
      </motion.button>
    </section>
  );
}
