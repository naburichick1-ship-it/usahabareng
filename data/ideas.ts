import type { Idea } from "../types/idea"

export const DEFAULT_IDEAS: Idea[] = [
  { id: "1", title: "Kopi Nusantara Keliling", category: "Minuman", description: "Jual kopi lokal via gerobak modern di area kampus & perkantoran. Butuh partner barista & marketing.", likes_count: 128, joins_count: 24, teknik: "Jualan Langsung", modal: "Rp 3.000.000", tools: "Gerobak, Mesin Espresso, Gelas", skill: "Barista, Marketing", kopdar_type: "Offline", kopdar_date: "14 Januari 2026 pukul 19.00 WIB", kopdar_loc: "Kopi Kala, Jakarta Selatan" },
  { id: "2", title: "Fashion Lokal Anak Muda", category: "Fashion", description: "Brand pakaian oversize dengan desain khas Indonesia. Cari partner untuk produksi & konten.", likes_count: 96, joins_count: 18, teknik: "Pre-Order via IG", modal: "Rp 5.000.000", tools: "Mesin Jahit, Kain, Pola", skill: "Desain, Konten", kopdar_type: "Online", kopdar_date: "15 Januari 2026 pukul 20.00 WIB", kopdar_loc: "Link Zoom menyusul" },
  { id: "3", title: "Dapur Sehat Rumahan", category: "Kuliner", description: "Makanan sehat siap saji untuk pekerja kantoran. Butuh partner dapur, admin & kurir.", likes_count: 214, joins_count: 32, teknik: "Pre-Order via WA", modal: "Rp 2.000.000", tools: "Kompor, Rice Cooker, Box Makanan", skill: "Masak, Admin WA", kopdar_type: "Offline", kopdar_date: "12 Januari 2026 pukul 19.00 WIB", kopdar_loc: "Cafe Kopi Nusantara, Jakarta Selatan" },
  { id: "4", title: "Jasa Konten untuk UMKM", category: "Digital", description: "Bantu UMKM naik kelas lewat konten medsos & foto produk. Cari partner desainer & copywriter.", likes_count: 87, joins_count: 15, teknik: "Jasa / Project", modal: "Rp 500.000", tools: "HP, Kamera, Canva", skill: "Desain, Copywriting", kopdar_type: "Online", kopdar_date: "16 Januari 2026 pukul 19.00 WIB", kopdar_loc: "Google Meet menyusul" },
]

export const IMAGES: Record<string, string> = {
  "Kopi Nusantara Keliling": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
  "Fashion Lokal Anak Muda": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
  "Dapur Sehat Rumahan": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
  "Jasa Konten untuk UMKM": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
}

export const CAT_COLOR: Record<string, string> = {
  Kuliner: "bg-orange-100 text-orange-700",
  Minuman: "bg-amber-100 text-amber-700",
  Fashion: "bg-pink-100 text-pink-700",
  Digital: "bg-blue-100 text-blue-700",
  Lainnya: "bg-gray-100 text-gray-700",
}

export const CATS = ["Semua", "Kuliner", "Minuman", "Fashion", "Digital"]