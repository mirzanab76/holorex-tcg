export interface Stat {
  value: string;
  label: string;
}

export const stats: ReadonlyArray<Stat> = [
  { value: "500K+", label: "Kartu tergrade" },
  { value: "99.9%", label: "Akurasi grading" },
  { value: "180+", label: "Negara" },
  { value: "24/7", label: "Vault aman" },
];

export interface FeatureCard {
  name: string;
  rarity: string;
  price: string;
  gradient: string;
}

export const featuredCards: ReadonlyArray<FeatureCard> = [
  { name: "Pikachu Illustrator", rarity: "Promo · PSA 10", price: "$5,200,000", gradient: "from-yellow-300/40 to-amber-700/30" },
  { name: "Charizard 1st Ed", rarity: "Holo · PSA 9", price: "$420,000", gradient: "from-orange-400/40 to-red-800/30" },
  { name: "Mewtwo Full Art", rarity: "Ultra Rare", price: "$3,800", gradient: "from-fuchsia-400/40 to-purple-900/30" },
  { name: "Umbreon Gold Star", rarity: "Secret · PSA 10", price: "$70,000", gradient: "from-cyan-300/40 to-indigo-900/30" },
];

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const services: ReadonlyArray<Service> = [
  { title: "Grading Resmi", description: "Penilaian kondisi 1–10 oleh ahli bersertifikat dengan slab tersegel.", icon: "🔍" },
  { title: "Marketplace", description: "Jual-beli kartu langka dengan harga pasar real-time yang transparan.", icon: "💹" },
  { title: "Vault Storage", description: "Penyimpanan koleksi berasuransi penuh di brankas iklim terkontrol.", icon: "🔐" },
  { title: "Lelang Eksklusif", description: "Akses lelang kartu ikonik untuk kolektor papan atas.", icon: "🔨" },
];

export interface Step {
  step: string;
  title: string;
  description: string;
}

export const grading: ReadonlyArray<Step> = [
  { step: "01", title: "Kirim Kartu", description: "Daftarkan dan kirim kartu Anda dengan label keamanan kami." },
  { step: "02", title: "Autentikasi", description: "Verifikasi keaslian dengan pemindaian multi-spektrum." },
  { step: "03", title: "Evaluasi", description: "Penilaian sudut, tepi, permukaan, dan sentering oleh 3 ahli." },
  { step: "04", title: "Enkapsulasi", description: "Kartu disegel dalam slab tamper-proof dengan sertifikat digital." },
];

export interface Rarity {
  name: string;
  color: string;
  description: string;
}

export const rarities: ReadonlyArray<Rarity> = [
  { name: "Common", color: "#94a3b8", description: "Lingkaran hitam · mudah ditemukan." },
  { name: "Uncommon", color: "#67e8f9", description: "Wajik · sedikit lebih langka." },
  { name: "Rare Holo", color: "#fde047", description: "Bintang · foil berkilau ikonik." },
  { name: "Full Art", color: "#f0abfc", description: "Ilustrasi memenuhi seluruh kartu." },
  { name: "Secret Rare", color: "#fbbf24", description: "Emas · nomor melebihi set." },
  { name: "Rainbow Rare", color: "#a5b4fc", description: "Holo pelangi · paling dicari." },
];

export interface EventItem {
  name: string;
  date: string;
  prize: string;
}

export const events: ReadonlyArray<EventItem> = [
  { name: "HOLOREX Championship", date: "12 Jul 2026 · Tokyo", prize: "$100,000" },
  { name: "Holo Draft Night", date: "26 Jul 2026 · Online", prize: "$15,000" },
  { name: "Collector's Gala", date: "09 Agu 2026 · Singapura", prize: "Kartu Eksklusif" },
];

export interface Testimonial {
  quote: string;
  author: string;
}

export const testimonials: ReadonlyArray<Testimonial> = [
  { quote: "Grading tercepat dan paling tepercaya yang pernah saya pakai.", author: "Kenji · Kolektor Veteran" },
  { quote: "Vault-nya membuat saya tenang menyimpan koleksi bernilai tinggi.", author: "Marisa · Investor Kartu" },
  { quote: "Marketplace dengan harga paling transparan di industri.", author: "Dev · Pemain Kompetitif" },
];
