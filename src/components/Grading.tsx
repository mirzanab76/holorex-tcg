import { motion } from "framer-motion";
import { fadeUp, staggerParent, smooth, viewportOnce } from "../lib/motion";
import { grading } from "../data/content";

const Grading = (): JSX.Element => {
  return (
    <section id="grading" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mb-16 text-center"
        >
          <span className="eyebrow">Proses Grading</span>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Dari kartu ke <span className="text-accent">slab tersertifikasi</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-8 md:grid-cols-4"
        >
          {grading.map((step) => (
            <motion.div key={step.step} variants={fadeUp} transition={smooth}>
              <div className="font-display text-6xl text-white/10">{step.step}</div>
              <div className="mt-4 accent-line" />
              <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Grading;
