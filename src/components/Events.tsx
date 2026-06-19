import { motion } from "framer-motion";
import { fadeUp, staggerParent, smooth, viewportOnce } from "../lib/motion";
import { events } from "../data/content";

const Events = (): JSX.Element => {
  return (
    <section id="events" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mb-16 text-center"
        >
          <span className="eyebrow">Turnamen &amp; Event</span>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Bertanding untuk <span className="text-accent">kejayaan</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-4"
        >
          {events.map((event) => (
            <motion.div
              key={event.name}
              variants={fadeUp}
              transition={smooth}
              className="glass flex flex-col items-start justify-between gap-3 rounded-2xl p-6 transition hover:bg-white/10 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-display text-xl">{event.name}</h3>
                <p className="mt-1 text-sm text-white/55">{event.date}</p>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-sm uppercase tracking-widest text-cyan-200/70">Hadiah</span>
                <span className="font-display text-lg text-yellow-300">{event.prize}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Events;
