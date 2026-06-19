import { motion } from "framer-motion";
import { fadeUp, staggerParent, smooth, viewportOnce } from "../lib/motion";
import { rarities } from "../data/content";

const Rarities = (): JSX.Element => {
  return (
    <section id="rarities" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mb-16 text-center"
        >
          <span className="eyebrow">Tingkat Kelangkaan</span>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Kenali setiap <span className="text-accent">simbol</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-6 md:grid-cols-3"
        >
          {rarities.map((rarity) => (
            <motion.div
              key={rarity.name}
              variants={fadeUp}
              transition={smooth}
              className="glass flex items-center gap-4 rounded-2xl p-5"
            >
              <span
                className="h-4 w-4 flex-shrink-0 rounded-full"
                style={{ backgroundColor: rarity.color, boxShadow: `0 0 12px ${rarity.color}` }}
              />
              <div>
                <div className="font-display text-base">{rarity.name}</div>
                <div className="text-xs text-white/55">{rarity.description}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Rarities;
