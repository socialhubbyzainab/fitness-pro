import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden flex items-center">

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-yellow-500/20 blur-[180px]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="uppercase tracking-[8px] text-yellow-400 mb-6"
        >
          Elite Fitness Experience
        </motion.p>

        <motion.h1
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-8xl lg:text-[9rem] font-black leading-none"
        >
          UNLEASH
          <br />
          YOUR
          <br />
          POTENTIAL
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-xl text-zinc-400 text-lg mt-8"
        >
          Transform your body with AI-powered fitness,
          elite coaching, premium gym access and
          world-class recovery.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex gap-4 flex-wrap"
        >
          <button className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            Start Journey
          </button>

          <button className="border border-white/20 px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
            Watch Story
          </button>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white mt-2 rounded-full" />
        </div>
      </motion.div>

    </section>
  );
}

export default Hero;