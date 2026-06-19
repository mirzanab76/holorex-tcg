import { motion } from "framer-motion";
import { fadeUp, staggerParent, smooth, viewportOnce } from "../lib/motion";
import { testimonials } from "../data/content";

const Testimonials = (): JSX.Element => {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mb-16 text-center text-4xl font-bold md:text-5xl"
        >
          Dipercaya para <span className="text-accent">kolektor</span>
        </motion.h2>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((item) => (
            <motion.figure
              key={item.author}
              variants={fadeUp}
              transition={smooth}
              className="glass flex h-full flex-col rounded-3xl p-8"
            >
              <blockquote className="text-lg leading-relaxed text-white/85">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm uppercase tracking-[0.25em] text-cyan-200/70">
                {item.author}
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
