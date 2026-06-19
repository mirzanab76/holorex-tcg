import { motion } from "framer-motion";
import { fadeUp, smooth, smoothSlow, smoothDelay, smoothDelay2 } from "../lib/motion";

const Hero = (): JSX.Element => {
  return (
    <section id="hero" className="relative flex min-h-screen items-center">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={smooth}
            className="eyebrow mb-6"
          >
            Premium Trading Card Game
          </motion.span>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={smoothSlow}
            className="text-6xl font-bold leading-[1.02] md:text-8xl"
          >
            Koleksi yang <span className="text-accent">berkilau</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={smoothDelay}
            className="mt-8 max-w-md text-lg leading-relaxed text-white/70"
          >
            HOLOREX adalah rumah bagi para kolektor kartu legendaris — grading
            resmi, marketplace tepercaya, dan vault teraman untuk harta karun
            foil Anda.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={smoothDelay2}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#featured"
              className="rounded-full bg-yellow-300 px-8 py-3 font-semibold tracking-wide text-[#0a0a16] transition hover:bg-yellow-200"
            >
              Jelajahi koleksi
            </a>
            <a
              href="#services"
              className="rounded-full border border-white/30 px-8 py-3 font-medium tracking-wide text-white transition hover:bg-white/10"
            >
              Layanan kami
            </a>
          </motion.div>
        </div>
        <div aria-hidden className="hidden md:block" />
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.35em] text-white/40">
        Gerakkan kursor · Scroll
      </div>
    </section>
  );
};

export default Hero;
