import { motion } from "framer-motion";
import { fadeUp, staggerParent, smooth, viewportOnce } from "../lib/motion";
import { featuredCards } from "../data/content";

const FeaturedCards = (): JSX.Element => {
  return (
    <section id="featured" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="eyebrow">Koleksi Pilihan</span>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Kartu paling <span className="text-accent">dicari</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60">
            Dari promo legendaris hingga holo edisi pertama — semuanya tersegel
            dan tergrade resmi.
          </p>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featuredCards.map((card) => (
            <motion.div
              key={card.name}
              variants={fadeUp}
              transition={smooth}
              className="group glass overflow-hidden rounded-3xl p-4 transition hover:-translate-y-2"
            >
              <div
                className={`relative mb-4 flex aspect-[3/4] items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient}`}
              >
                <span className="text-5xl drop-shadow-lg">✨</span>
                <span className="absolute right-3 top-3 rounded-full bg-black/40 px-3 py-1 text-[10px] uppercase tracking-widest text-white/80">
                  {card.rarity}
                </span>
              </div>
              <h3 className="font-display text-lg">{card.name}</h3>
              <div className="mt-1 text-sm text-yellow-300/90">{card.price}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCards;
