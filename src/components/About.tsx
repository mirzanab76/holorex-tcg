import { motion } from "framer-motion";
import { fadeUp, smooth, smoothDelay, viewportOnce } from "../lib/motion";

const About = (): JSX.Element => {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
        >
          <span className="eyebrow">Tentang Kami</span>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            Lebih dari kartu — sebuah <span className="text-accent">warisan</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            Sejak 2014, HOLOREX menjadi rumah para kolektor yang memburu kartu
            paling ikonik di dunia. Kami memadukan keahlian grading, teknologi
            autentikasi, dan komunitas global.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Setiap kartu yang melewati tangan kami diperlakukan seperti karya
            seni — karena memang begitulah adanya.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smoothDelay}
          className="glass relative overflow-hidden rounded-3xl p-12"
        >
          <div className="font-display text-7xl text-accent">“”</div>
          <p className="-mt-6 text-2xl font-medium leading-relaxed text-white/90">
            Kartu yang langka menyimpan cerita. Tugas kami adalah menjaga cerita
            itu tetap bercahaya.
          </p>
          <div className="mt-8 accent-line" />
          <p className="mt-6 text-sm uppercase tracking-[0.3em] text-cyan-200/70">
            Aria Tanaka · Founder &amp; Head Grader
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
