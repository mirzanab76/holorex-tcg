import { motion } from "framer-motion";
import { scaleIn, smooth, viewportOnce } from "../lib/motion";

const CTA = (): JSX.Element => {
  return (
    <section id="cta" className="relative px-6 py-32">
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        transition={smooth}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-yellow-300/15 via-cyan-300/10 to-fuchsia-400/10 p-12 text-center md:p-16"
      >
        <span className="eyebrow">Gabung Komunitas</span>
        <h2 className="mx-auto mt-4 max-w-xl text-3xl font-bold md:text-5xl">
          Mulai koleksi <span className="text-accent">legendaris</span> Anda
        </h2>
        <p className="mx-auto mt-4 max-w-md text-white/65">
          Daftar untuk drop kartu eksklusif, undangan lelang, dan tips grading
          dari para ahli kami.
        </p>
        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            type="email"
            required
            placeholder="Alamat email Anda"
            className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-cyan-300/50"
          />
          <button
            type="submit"
            className="rounded-full bg-yellow-300 px-7 py-3 font-semibold tracking-wide text-[#0a0a16] transition hover:bg-yellow-200"
          >
            Daftar
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default CTA;
