# HOLOREX — 3D Premium Trading Card Game

Website company profile untuk brand TCG (Trading Card Game) dengan animasi 3D **kartu Pokémon Pikachu holografik** yang sangat interaktif terhadap kursor dan scroll.
Dibangun dengan **React + TypeScript + Tailwind CSS + Three.js** (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`).

## ✨ Fitur
- 13 section: Navbar, Hero, About, Stats, Featured Cards, 3D Showcase, Services, Grading, Rarities, Events, Testimonials, CTA, Footer.
- **Kartu Pikachu 3D** dibangun dari primitif Three.js: badan kartu (RoundedBox) dengan **foil holografik** (`meshPhysicalMaterial` + `iridescence` + `clearcoat`), jendela ilustrasi, dan Pikachu (wajah, telinga ujung-hitam, mata + kilau, pipi merah, ekor petir).
- **Sangat interaktif & smooth** (semua dihaluskan dengan `THREE.MathUtils.damp`, tanpa gerakan menyentak).
- **Environment kustom** (Lightformer warna-warni) agar foil memantulkan pelangi tanpa file HDR eksternal.
- **Bloom** membuat foil & pipi Pikachu bercahaya (efek memukau).
- Estetika: deep navy `#0a0a16` + aksen holo kuning/cyan/fuchsia, font Space Grotesk.

## 🚀 Menjalankan

```bash
npm install
npm run dev
```

Buka URL yang muncul (biasanya http://localhost:5173).

## 🏗️ Build Produksi

```bash
npm run build
npm run preview
```

## 📁 Struktur

```
src/
├── components/
│   ├── Navbar  Hero  About  Stats  FeaturedCards  Showcase
│   ├── Services  Grading  Rarities  Events  Testimonials  CTA  Footer
│   └── three/
│       ├── Scene.tsx         # Canvas, Environment, Bloom
│       └── PikachuCard.tsx   # kartu Pikachu 3D + interaksi halus
├── hooks/   useMouse.ts, useScrollProgress.ts
├── lib/     motion.ts (preset framer-motion halus)
├── data/    content.ts (konten section)
└── App.tsx  main.tsx  index.css
```

## 🧠 Logika Interaksi 3D (semua halus, tanpa gerakan cepat)
Digerakkan oleh scroll (`useScrollProgress`, 0→1) dan kursor (`useMouse`, [-1,1]):
- **Scroll → putaran penuh 360°**: kartu berputar satu putaran penuh seiring scroll (memperlihatkan sisi belakang lalu kembali menghadap depan tepat di Showcase).
- **Scroll → maju ke kamera + membesar**: kartu mendekat dan membesar perlahan.
- **Scroll → Pikachu pop-out**: kepala Pikachu menyembul keluar dari kartu dan sedikit membesar.
- **Scroll → pipi menyala**: emissive pipi Pikachu naik (dengan denyut lembut).
- **Scroll → ekor petir menyembul** dan bergoyang halus.
- **Kursor → tilt foil**: kemiringan X/Y membuat foil memantulkan pelangi (efek kartu asli).
- **Kursor → parallax**: kartu bergeser halus mengikuti kursor.
- **Idle**: ayunan sinus lambat agar kartu tetap “hidup” saat diam.
- Semua transisi dihaluskan dengan `THREE.MathUtils.damp` (independen frame rate).

> Catatan: Pikachu/Pokémon adalah merek dagang The Pokémon Company/Nintendo. Proyek ini hanya demo teknis, bukan produk resmi atau untuk komersialisasi.
