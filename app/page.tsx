"use client";
import { useState } from "react";

const IDEAS = [
  {
    id: 1, cat: "Minuman", title: "Kopi Nusantara Keliling",
    desc: "Jual kopi lokal via gerobak modern di area kampus & perkantoran. Butuh partner barista & marketing.",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
    likes: 128, supporters: "+5",
  },
  {
    id: 2, cat: "Fashion", title: "Fashion Lokal Anak Muda",
    desc: "Brand pakaian oversize dengan desain khas Indonesia. Cari partner untuk produksi & konten.",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800",
    likes: 96, supporters: "+3",
  },
  {
    id: 3, cat: "Kuliner", title: "Dapur Sehat Rumahan",
    desc: "Makanan sehat siap saji untuk pekerja kantoran. Butuh partner dapur, admin & kurir.",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
    likes: 214, supporters: "+7",
  },
  {
    id: 4, cat: "Digital", title: "Jasa Konten untuk UMKM",
    desc: "Bantu UMKM naik kelas lewat konten medsos & foto produk. Cari partner desainer & copywriter.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    likes: 87, supporters: "+2",
  },
  {
    id: 5, cat: "Jasa", title: "Jasa Cuci Sofa, Kasur & Toren",
    desc: "Cuci sofa, kasur, toren panggilan ke rumah. Modal patungan, alat bareng.",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
    likes: 154, supporters: "+5",
  },
  {
    id: 6, cat: "Produk", title: "Sabun & Shampo Herbal Lidah Buaya",
    desc: "Sabun dan shampo herbal dari lidah buaya asli. Natural, tanpa bahan keras.",
    img: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=800",
    likes: 76, supporters: "+4",
  },
  {
    id: 7, cat: "Produk", title: "Jual Craft Resin / Gypsum",
    desc: "Kerajinan resin dan gypsum handmade, coaster, vas, dekorasi. Cocok buat hadiah.",
    img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800",
    likes: 65, supporters: "+3",
  },
  {
    id: 8, cat: "Tanaman", title: "Usaha Tanaman Indoor",
    desc: "Jual tanaman indoor hias, perawatan dan styling rumah. Modal kecil, repeat order.",
    img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800",
    likes: 112, supporters: "+6",
  },
];

export default function Home() {
  const [likes, setLikes] = useState<Record<number, number>>(
    Object.fromEntries(IDEAS.map(i => [i.id, i.likes]))
  );
  const [joined, setJoined] = useState<Record<number, boolean>>({});

  return (
    <div style={{fontFamily: "sans-serif", background: "#fff", color: "#0f172a"}}>
      {/* NAVBAR */}
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px", position: "sticky", top: 0, background: "#fff", zIndex: 10, borderBottom: "1px solid #eee"}}>
        <div style={{fontWeight: 900, fontSize: 22}}>🌿 Usaha Bareng</div>
        <div style={{display: "flex", gap: 20, fontSize: 14, fontWeight: 600}}>
          <span style={{color: "#16a34a", borderBottom: "3px solid #a3e635"}}>Beranda</span>
          <span>Ide Usaha</span><span>Partner</span><span>Tentang</span><span>Kontak</span>
        </div>
        <button style={{background: "#0b2a4a", color: "#fff", border: "none", padding: "10px 18px", borderRadius: 999, fontWeight: 700}}>Masuk 👤</button>
      </div>

      {/* HERO */}
      <div style={{margin: 16, borderRadius: 28, background: "#0a1a2e", color: "#fff", padding: "48px 32px", position: "relative", overflow: "hidden"}}>
        <div style={{display: "inline-block", border: "1px solid #ffffff33", padding: "6px 12px", borderRadius: 999, fontSize: 12, letterSpacing: 1}}>● PLATFORM KEMITRAAN USAHA</div>
        <h1 style={{fontSize: 52, lineHeight: 1.05, fontWeight: 900, margin: "20px 0 0"}}>Punya Ide<br/>atau ingin melebarkan usaha?<br/><span style={{color: "#a3e635"}}>Jangan Jalan<br/>Sendiri.</span></h1>
        <p style={{color: "#cbd5e1", maxWidth: 520, marginTop: 16, lineHeight: 1.6}}>Temukan partner yang tepat, berbagi modal, skill, dan semangat — untuk membangun usaha yang lebih kuat bersama.</p>
        <div style={{display: "flex", gap: 12, marginTop: 24}}>
          <button style={{background: "#a3e635", border: "none", padding: "12px 20px", borderRadius: 999, fontWeight: 800}}>Cari Ide Sekarang →</button>
          <button style={{background: "transparent", color: "#fff", border: "1px solid #fff", padding: "12px 20px", borderRadius: 999}}>▶ Cara Kerja</button>
        </div>
        <div style={{display: "flex", gap: 32, marginTop: 32, fontSize: 13, color: "#cbd5e1"}}>
          <div><b style={{color: "#fff", fontSize: 16}}>1.200+</b><br/>Partner Terdaftar</div>
          <div><b style={{color: "#fff", fontSize: 16}}>350+</b><br/>Ide Usaha</div>
          <div><b style={{color: "#fff", fontSize: 16}}>Komunitas Aktif</b><br/>& Supportif</div>
        </div>
        <div style={{position: "absolute", right: 24, top: 24, background: "#fff", color: "#0f172a", padding: "10px 14px", borderRadius: 12, fontSize: 13, boxShadow: "0 10px 30px rgba(0,0,0,.3)"}}>
          ✅ <b>Partner Ditemukan!</b><br/><span style={{color: "#64748b"}}>3 orang tertarik dengan idemu</span>
        </div>
        <div style={{position: "absolute", left: 24, bottom: 24, background: "#fff", color: "#0f172a", padding: "10px 14px", borderRadius: 12, fontSize: 13, display: "flex", gap: 10, alignItems: "center"}}>
          <img src="https://i.pravatar.cc/80?img=47" style={{width: 40, height: 40, borderRadius: "50%"}} />
          <div><b>Rina</b><br/><span style={{color: "#64748b"}}>baru saja join</span><br/>● Ide: Catering Sehat</div>
        </div>
      </div>

      {/* JUDUL TENGAH */}
      <div style={{textAlign: "center", padding: "20px 16px"}}>
        <h2 style={{fontSize: 38, fontWeight: 900, margin: 0}}>Cari partner di sini.</h2>
        <h2 style={{fontSize: 28, fontWeight: 800, margin: "6px 0"}}>Ringan sama dijinjing, berat sama dipikul.</h2>
        <p style={{color: "#64748b"}}>Usaha jadi lebih gampang kalo dikeroyok bareng-bareng.</p>
      </div>

      {/* KARTU IDE */}
      <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 18, padding: "0 24px 24px"}}>
        {IDEAS.map(idea => (
          <div key={idea.id} style={{border: "1px solid #e2e8f0", borderRadius: 18, overflow: "hidden", background: "#fff", boxShadow: "0 4px 16px rgba(0,0,0,.05)"}}>
            <div style={{position: "relative"}}>
              <img src={idea.img} style={{width: "100%", height: 180, objectFit: "cover"}} />
              <span style={{position: "absolute", top: 12, left: 12, background: "#fff", padding: "5px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700}}>{idea.cat}</span>
              <span style={{position: "absolute", top: 12, right: 12, background: "#ffffffcc", padding: 6, borderRadius: "50%"}}>♡</span>
            </div>
            <div style={{padding: 16}}>
              <h3 style={{margin: "0 0 8px", fontSize: 18}}>{idea.title}</h3>
              <p style={{color: "#64748b", fontSize: 13, lineHeight: 1.6, minHeight: 62}}>{idea.desc}</p>
              <div style={{display: "flex", gap: 8, marginTop: 12}}>
                <button onClick={() => setLikes(p => ({...p, [idea.id]: p[idea.id]+1}))} style={{flex: 1, padding: "10px", borderRadius: 999, border: "1px solid #ddd", background: "#fff", fontWeight: 700}}>♡ Like {likes[idea.id]}</button>
                <button onClick={() => setJoined(p => ({...p, [idea.id]: true}))} style={{flex: 1, padding: "10px", borderRadius: 999, border: "none", background: joined[idea.id] ? "#16a34a" : "#0284c7", color: "#fff", fontWeight: 800}}>{joined[idea.id] ? "✓ Sudah Join" : "Join →"}</button>
              </div>
              <div style={{display: "flex", alignItems: "center", justifyContent: "center", gap: 4, marginTop: 14}}>
                {[1,2,3,4,5].map(n => <img key={n} src={`https://i.pravatar.cc/60?img=${idea.id*5+n}`} style={{width: 28, height: 28, borderRadius: "50%", border: "2px solid #fff"}} />)}
                <span style={{background: "#f1f5f9", padding: "4px 8px", borderRadius: 999, fontSize: 12}}>{idea.supporters}</span>
              </div>
              <p style={{textAlign: "center", fontSize: 12, color: "#94a3b8", margin: "6px 0 0"}}>5 supporter</p>
            </div>
          </div>
        ))}
      </div>

      {/* TOMBOL BAWAH */}
      <div style={{display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", padding: "0 16px 30px"}}>
        <button style={{background: "#a3e635", border: "none", padding: "12px 20px", borderRadius: 999, fontWeight: 800}}>⊕ Kirim Ide Usaha</button>
        <button style={{background: "#0b2a4a", color: "#fff", border: "none", padding: "12px 20px", borderRadius: 999, fontWeight: 800}}>👥 Gabung Jadi Partner</button>
        <button style={{background: "#fff", border: "1px solid #cbd5e1", padding: "12px 20px", borderRadius: 999, fontWeight: 700}}>Lihat Semua Ide →</button>
      </div>

      {/* FOOTER */}
      <div style={{display: "flex", justifyContent: "space-between", padding: "16px 24px", borderTop: "1px solid #eee", fontSize: 13, color: "#64748b", flexWrap: "wrap", gap: 10}}>
        <span>🌿 <b style={{color: "#0f172a"}}>Usaha Bareng</b> &nbsp; © 2025 Usaha Bareng — Dibuat untuk memulai bareng, bukan sendiri.</span>
        <span>Privasi &nbsp;•&nbsp; Ketentuan &nbsp;•&nbsp; Bantuan</span>
      </div>
    </div>
  );
}