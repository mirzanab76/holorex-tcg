import { forwardRef } from "react";
import { motion } from "framer-motion";
import { fadeUp, smooth, viewportOnce } from "../lib/motion";

const descriptors: ReadonlyArray<{ label: string; value: string }> = [
  { label: "Kartu", value: "Pikachu · Holo" },
  { label: "Tipe", value: "Lightning" },
  { label: "HP", value: "60" },
  { label: "Grade", value: "GEM MINT 10" },
];

const Showcase = forwardRef<HTMLElement>((_props, ref): JSX.Element => {
  return (
    <section id="showcase" ref={ref} className="relative px-6 py-36">
      <div className="mx-auto max-w-6xl text-center">
        <motion.span
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="eyebrow"
        >
          Foil Holografik Interaktif
        </motion.span>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mx-auto mt-4 max-w-2xl text-4xl font-bold md:text-6xl"
        >
          Scroll untuk memutar, gerakkan kursor untuk <span className="text-accent">memiringkan</span>
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mx-auto mt-6 max-w-lg text-white/65"
        >
          Saat Anda menggulir, kartu berputar penuh dan mendekat sementara Pikachu
          menyembul keluar dengan pipi yang makin bercahaya — semuanya halus.
        </motion.p>
      </div>

      {/* Ruang agar kartu Pikachu 3D (canvas di belakang) menjadi fokus utama */}
      <div aria-hidden className="h-[60vh]" />

      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
        {descriptors.map((item) => (
          <motion.div
            key={item.label}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={smooth}
            className="bg-[#0a0a16] p-6 text-center"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-cyan-200/60">{item.label}</div>
            <div className="mt-2 font-display text-lg">{item.value}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
});

Showcase.displayName = "Showcase";
export default Showcase;
