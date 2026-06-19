const links: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Koleksi", href: "#featured" },
  { label: "Layanan", href: "#services" },
  { label: "Grading", href: "#grading" },
  { label: "Event", href: "#events" },
];

const Navbar = (): JSX.Element => {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#0a0a16]/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-display text-2xl font-bold tracking-[0.15em] holo-text">
          HOLOREX
        </a>
        <ul className="hidden gap-10 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm tracking-wide text-white/70 transition hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#cta"
          className="rounded-full border border-cyan-300/40 px-5 py-2 text-sm tracking-wide text-cyan-100 transition hover:bg-cyan-300/10"
        >
          Gabung
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
