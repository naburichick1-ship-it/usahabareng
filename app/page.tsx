"use client"
import { useEffect, useMemo, useState } from "react"
import { supabase } from "../lib/supabase"

type Idea = { id: string, title: string, category: string, description: string, likes_count: number, joins_count: number, created_at?: string }

const DEFAULT_IDEAS: Idea[] = [
  { id: "1", title: "Kopi Nusantara Keliling", category: "Minuman", description: "Jual kopi lokal via gerobak modern di area kampus & perkantoran. Butuh partner barista & marketing.", likes_count: 128, joins_count: 24 },
  { id: "2", title: "Fashion Lokal Anak Muda", category: "Fashion", description: "Brand pakaian oversize dengan desain khas Indonesia. Cari partner untuk produksi & konten.", likes_count: 96, joins_count: 18 },
  { id: "3", title: "Dapur Sehat Rumahan", category: "Kuliner", description: "Makanan sehat siap saji untuk pekerja kantoran. Butuh partner dapur, admin & kurir.", likes_count: 214, joins_count: 32 },
  { id: "4", title: "Jasa Konten untuk UMKM", category: "Digital", description: "Bantu UMKM naik kelas lewat konten medsos & foto produk. Cari partner desainer & copywriter.", likes_count: 87, joins_count: 15 },
]
const IMAGES: any = {
  "Kopi Nusantara Keliling": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
  "Fashion Lokal Anak Muda": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
  "Dapur Sehat Rumahan": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
  "Jasa Konten untuk UMKM": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
}
const CAT_COLOR: any = { Kuliner: "bg-orange-100 text-orange-700", Minuman: "bg-amber-100 text-amber-700", Fashion: "bg-pink-100 text-pink-700", Digital: "bg-blue-100 text-blue-700", Lainnya: "bg-gray-100 text-gray-700" }
const CATS = ["Semua", "Kuliner", "Minuman", "Fashion", "Digital"]

export default function Home() {
  const [ideas, setIdeas] = useState<Idea[]>(DEFAULT_IDEAS)
  const [search, setSearch] = useState("")
  const [cat, setCat] = useState("Semua")
  const [sort, setSort] = useState("populer")
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const [user, setUser] = useState<any>(null)
  const [authEmail, setAuthEmail] = useState("")
  const [otpCode, setOtpCode] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [loadingOtp, setLoadingOtp] = useState(false)
  const [toast, setToast] = useState("")
  const [popup, setPopup] = useState<"login" | "cara" | "kirim" | "partner" | "join" | null>(null)
  const [selected, setSelected] = useState<Idea | null>(null)
  const [fName, setFName] = useState(""); const [fWa, setFWa] = useState(""); const [fMsg, setFMsg] = useState("")
  const [nTitle, setNTitle] = useState(""); const [nCat, setNCat] = useState("Kuliner"); const [nDesc, setNDesc] = useState("")
  const [pName, setPName] = useState(""); const [pSkill, setPSkill] = useState("")

  useEffect(() => { supabase.from("ideas").select("*").order("created_at").then(({ data }) => { if (data && data.length > 0) setIdeas(data) }) }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
      if (session?.user) setPopup(null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  function showToast(t: string) { setToast(t); setTimeout(() => setToast(""), 3000) }
  function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }) }

  async function loginGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    })
  }

  async function sendOtp() {
    if (!authEmail || !authEmail.includes("@")) return showToast("Isi email yang bener ya!")
    setLoadingOtp(true)
    const { error } = await supabase.auth.signInWithOtp({
      email: authEmail,
      options: { shouldCreateUser: true }
    })
    setLoadingOtp(false)
    if (error) return showToast("Error: " + error.message)
    setOtpSent(true)
    showToast("Kode dikirim ke email lu! Cek inbox / spam 📧")
  }

  async function verifyOtp() {
    if (!otpCode || otpCode.length !== 6) return showToast("Isi 6 digit kode-nya!")
    const { error } = await supabase.auth.verifyOtp({
      email: authEmail,
      token: otpCode,
      type: 'email'
    })
    if (error) return showToast("Kode salah / kadaluarsa, coba kirim ulang!")
    setOtpSent(false); setOtpCode("")
    showToast("Berhasil masuk! 🎉")
  }

  async function logout() {
    await supabase.auth.signOut()
    setUser(null)
    showToast("Berhasil logout")
  }

  const filtered = useMemo(() => {
    let list = ideas.filter(i => (cat === "Semua" || i.category === cat) && (i.title + i.description + i.category).toLowerCase().includes(search.toLowerCase()))
    if (sort === "populer") list = [...list].sort((a, b) => b.likes_count - a.likes_count)
    return list
  }, [ideas, cat, search, sort])

  async function toggleLike(idea: Idea) {
    const isLiked = liked.has(idea.id)
    const next = isLiked ? idea.likes_count - 1 : idea.likes_count + 1
    setLiked(prev => { const n = new Set(prev); isLiked ? n.delete(idea.id) : n.add(idea.id); return n })
    setIdeas(p => p.map(i => i.id === idea.id ? { ...i, likes_count: next } : i))
    if (!isLiked) { await supabase.from("likes").insert({ idea_id: idea.id, user_name: user?.email || "anon" }); await supabase.from("ideas").update({ likes_count: next }).eq("id", idea.id) }
  }

  async function submitJoin() {
    if (!selected || !fName || !fWa) return showToast("Isi nama & WA dulu ya!")
    const next = selected.joins_count + 1
    setIdeas(p => p.map(i => i.id === selected.id ? { ...i, joins_count: next } : i))
    await supabase.from("joins").insert({ idea_id: selected.id, user_name: fName, user_wa: fWa })
    await supabase.from("ideas").update({ joins_count: next }).eq("id", selected.id)
    setPopup(null); setFName(""); setFWa(""); setFMsg("")
    showToast(`Berhasil Join ${selected.title}! 🎉`)
  }

  async function submitIde() {
    if (!nTitle || !nDesc) return showToast("Isi judul & deskripsi dulu!")
    const { data } = await supabase.from("ideas").insert({ title: nTitle, category: nCat, description: nDesc, likes_count: 0, joins_count: 0 }).select().single()
    setIdeas(p => [...p, data || { id: Date.now().toString(), title: nTitle, category: nCat, description: nDesc, likes_count: 0, joins_count: 0 }])
    setPopup(null); setNTitle(""); setNDesc(""); showToast("Ide berhasil dikirim! 🚀")
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb] font-sans text-slate-900">
      {toast && <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm shadow-xl">{toast}</div>}

      <nav className="sticky top-0 bg-white/95 backdrop-blur z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
          <div className="font-extrabold text-xl cursor-pointer" onClick={() => scrollTo("beranda")}>🌱 Usaha <span className="text-green-600">Bareng</span></div>
          <div className="hidden md:flex gap-7 text-[14px] font-medium text-slate-600">
            <button onClick={() => scrollTo("beranda")} className="text-green-700 font-bold">Beranda</button>
            <button onClick={() => scrollTo("ide")} className="hover:text-black">Ide Usaha</button>
            <button onClick={() => scrollTo("partner")}>Partner</button>
            <button onClick={() => scrollTo("tentang")}>Tentang</button>
            <button onClick={() => scrollTo("kontak")}>Kontak</button>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-3 py-1.5"><span>🔍</span><input value={search} onChange={e => setSearch(e.target.value)} onFocus={() => scrollTo("ide")} placeholder="Cari ide..." className="bg-transparent outline-none text-sm px-2 w-32" /></div>
            {user ? <div className="flex items-center gap-2"><span className="text-sm font-bold">Halo, {user.email?.split('@')[0]} 👋</span><button onClick={logout} className="text-xs underline">Logout</button></div> : <button onClick={() => setPopup("login")} className="bg-[#0a2a4d] text-white px-4 py-2 rounded-full text-sm font-semibold">Masuk 👤</button>}
          </div>
        </div>
      </nav>

      <section id="beranda" className="bg-[#0a1f33] text-white mx-3 md:mx-6 mt-4 rounded-[28px] overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 md:px-10 py-12 md:py-16">
          <div>
            <span className="inline-flex items-center gap-2 border border-white/20 bg-white/10 rounded-full px-3 py-1.5 text-[11px] tracking-wider">🟢 PLATFORM KEMITRAAN USAHA</span>
            <h1 className="text-[42px] leading-[1.05] md:text-[56px] font-extrabold mt-5">Punya Ide<br />atau ingin melebarkan usaha?<br /><span className="text-lime-300">Jangan Jalan Sendiri.</span></h1>
            <p className="text-slate-300 mt-4 leading-relaxed max-w-md">Temukan partner yang tepat, berbagi modal, skill, dan semangat — untuk membangun usaha yang lebih kuat bersama.</p>
            <div className="flex gap-3 mt-7 flex-wrap"><button onClick={() => scrollTo("ide")} className="bg-lime-300 text-black px-6 py-3 rounded-full font-bold text-sm">Cari Ide Sekarang →</button><button onClick={() => setPopup("cara")} className="border border-white/30 px-6 py-3 rounded-full text-sm font-semibold">▶ Cara Kerja</button></div>
            <div className="flex gap-8 mt-9"><div><p className="font-extrabold text-lg">1.200+</p><p className="text-xs text-slate-400">Partner Terdaftar</p></div><div><p className="font-extrabold text-lg">350+</p><p className="text-xs text-slate-400">Ide Usaha</p></div><div><p className="font-extrabold text-lg">Komunitas Aktif</p><p className="text-xs text-slate-400">& Supportif</p></div></div>
          </div>
          <div className="bg-white text-slate-900 rounded-3xl p-5 shadow-2xl">
            <div className="flex items-center gap-3"><div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">✅</div><div><p className="font-bold">Partner Ditemukan!</p><p className="text-xs text-slate-500">3 orang tertarik dengan idemu</p></div><span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Baru</span></div>
            <div className="bg-gray-50 rounded-2xl p-4 mt-4 flex gap-3 items-center"><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" className="w-10 h-10 rounded-full object-cover" /><div><p className="text-sm"><b>Rina</b> baru saja join</p><p className="text-xs text-slate-500">Ide: Catering Sehat • 2 menit lalu</p></div><button onClick={() => scrollTo("ide")} className="ml-auto text-xs font-bold text-blue-600">Lihat →</button></div>
            <div className="bg-gray-50 rounded-2xl p-4 mt-2 flex gap-3 items-center"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" className="w-10 h-10 rounded-full object-cover" /><div><p className="text-sm"><b>Andi</b> memberi Like</p><p className="text-xs text-slate-500">Ide: Kopi Nusantara Keliling</p></div><span>❤️</span></div>
            <button onClick={() => scrollTo("ide")} className="mt-4 w-full bg-[#0a2a4d] text-white py-3 rounded-full text-sm font-bold">Jelajahi Ide Usaha →</button>
          </div>
        </div>
      </section>

      <section id="ide" className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center">Cari partner di sini.</h2>
        <p className="text-xl md:text-2xl font-bold text-center mt-1">Ringan sama dijinjing, berat sama dipikul.</p>
        <p className="text-center text-slate-500 mt-2">Usaha jadi lebih gampang kalo dikeroyok bareng-bareng.</p>

        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {CATS.map(c => <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-sm font-semibold ${cat === c ? "bg-slate-900 text-white" : "bg-white border"}`}>{c}</button>)}
          <select value={sort} onChange={e => setSort(e.target.value)} className="px-4 py-2 rounded-full text-sm border bg-white"><option value="populer">🔥 Terpopuler</option><option value="baru">🆕 Terbaru</option></select>
        </div>
        <p className="text-center text-sm text-slate-500 mt-4">{filtered.length} ide ditemukan {search && <>untuk “<b>{search}</b>”</>}</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
          {filtered.map(idea => (
            <div key={idea.id} className="bg-white rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="relative"><img src={IMAGES[idea.title] || "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"} className="h-48 w-full object-cover" /><span className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full ${CAT_COLOR[idea.category] || CAT_COLOR.Lainnya}`}>{idea.category}</span><button onClick={() => toggleLike(idea)} className={`absolute top-3 right-3 w-9 h-9 rounded-full shadow flex items-center justify-center text-lg ${liked.has(idea.id) ? "bg-red-500 text-white" : "bg-white"}`}>{liked.has(idea.id) ? "♥" : "♡"}</button></div>
              <div className="p-5">
                <h3 className="font-bold text-[17px] leading-snug">{idea.title}</h3>
                <p className="text-[13px] text-slate-500 mt-2 leading-relaxed min-h-[72px]">{idea.description}</p>
                <div className="flex items-center gap-1 text-xs text-slate-400"><span>👥</span> {idea.joins_count} sudah join • 5 supporter</div>
                <div className="flex gap-2 mt-4"><button onClick={() => toggleLike(idea)} className={`flex-1 border py-2.5 rounded-full text-sm font-semibold ${liked.has(idea.id) ? "bg-red-50 border-red-200 text-red-600" : ""}`}>{liked.has(idea.id) ? "♥" : "♡"} {idea.likes_count}</button><button onClick={() => { setSelected(idea); setPopup("join") }} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-full text-sm font-bold">Join → ({idea.joins_count})</button></div>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-12 bg-white rounded-3xl mt-6"><p className="text-4xl">🔍</p><p className="font-bold mt-2">Gak ketemu, Met!</p><p className="text-sm text-slate-500">Coba kata lain, atau kirim ide lu sendiri.</p><button onClick={() => setPopup("kirim")} className="mt-4 bg-lime-300 px-5 py-2 rounded-full font-bold text-sm">+ Kirim Ide Usaha</button></div>}

        <div id="partner" className="flex justify-center gap-3 mt-10 flex-wrap">
          <button onClick={() => setPopup("kirim")} className="bg-lime-300 px-6 py-3 rounded-full font-bold text-sm shadow">+ Kirim Ide Usaha</button>
          <button onClick={() => setPopup("partner")} className="bg-[#0a2a4d] text-white px-6 py-3 rounded-full font-bold text-sm">👥 Gabung Jadi Partner</button>
        </div>
      </section>

      <section id="tentang" className="max-w-7xl mx-auto px-4 md:px-6 pb-14">
        <div className="bg-white rounded-[28px] p-8 md:p-10">
          <h3 className="text-2xl font-extrabold text-center">Kenapa harus bareng?</h3>
          <p className="text-center text-slate-500 mt-2 max-w-2xl mx-auto">Usaha Bareng adalah platform buat nyari teman usaha. Bukan cuma cari modal, tapi cari teman seperjuangan yang mau bangun bareng dari nol.</p>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="bg-gray-50 p-5 rounded-2xl text-center"><p className="text-3xl">🔍</p><b>1. Cari Ide</b><p className="text-sm text-slate-500 mt-1">Jelajahi ide usaha dari komunitas, filter sesuai minat lu.</p></div>
            <div className="bg-gray-50 p-5 rounded-2xl text-center"><p className="text-3xl">❤️</p><b>2. Like & Join</b><p className="text-sm text-slate-500 mt-1">Suka? Like. Serius? Join langsung, isi nama + WA.</p></div>
            <div className="bg-gray-50 p-5 rounded-2xl text-center"><p className="text-3xl">🚀</p><b>3. Bangun Bareng</b><p className="text-sm text-slate-500 mt-1">Ngobrol, bagi tugas, jalanin bareng sampe cuan.</p></div>
          </div>
        </div>
      </section>

      <footer id="kontak" className="max-w-7xl mx-auto px-6 pb-8 flex flex-col md:flex-row justify-between gap-3 text-sm text-slate-500">
        <div>🌱 <b className="text-slate-800">Usaha Bareng</b> — © 2025 Usaha Bareng — Dibuat untuk memulai bareng, bukan sendiri.</div>
        <div className="flex gap-5"><button onClick={() => showToast("Privasi: Data kamu aman, cuma dipake buat nyambungin partner.")}>Privasi</button><button onClick={() => showToast("Ketentuan: Jangan nipu, jangan spam, saling jaga.")}>Ketentuan</button><button onClick={() => showToast("Bantuan: Chat admin, nanti dibantu!")}>Bantuan</button></div>
      </footer>

      {popup && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setPopup(null)}><div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
        {popup === "login" && <>
          <div className="text-center">
            <h3 className="font-extrabold text-2xl">Sign in</h3>
            <p className="text-sm text-slate-500 mt-1">Enter your email and we<br/>will send you a 6 digit code.</p>
          </div>

          {!otpSent ? <>
            <input
              value={authEmail}
              onChange={e => setAuthEmail(e.target.value)}
              placeholder="Email"
              type="email"
              className="w-full border border-slate-300 p-3.5 rounded-full mt-6 outline-none focus:border-orange-300 px-5"
            />
            <button onClick={sendOtp} disabled={loadingOtp} className="w-full bg-[#ffcab0] hover:bg-[#ffb894] text-white py-3.5 rounded-full mt-3 font-bold">
              {loadingOtp ? "Mengirim..." : "Send code"}
            </button>
          </> : <>
            <p className="text-sm text-center mt-6 text-slate-500">Kode dikirim ke <b className="text-slate-800">{authEmail}</b></p>
            <input
              value={otpCode}
              onChange={e => setOtpCode(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
              placeholder="• • • • • •"
              inputMode="numeric"
              className="w-full border border-slate-300 p-4 rounded-full mt-3 outline-none text-center text-xl tracking-[0.5em] font-bold"
            />
            <button onClick={verifyOtp} className="w-full bg-[#ffcab0] hover:bg-[#ffb894] text-white py-3.5 rounded-full mt-3 font-bold">Verify & Masuk</button>
            <button onClick={() => { setOtpSent(false); setOtpCode("") }} className="w-full text-sm text-slate-400 mt-2">Ganti email</button>
          </>}

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-xs text-slate-400">or</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          <button onClick={loginGoogle} className="w-full border border-slate-200 py-3.5 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-50">
            <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.5 6.1 29.5 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.5 6.1 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.4 0 10.3-2.1 13.9-5.5l-6.4-5.4C29.2 34.8 26.7 36 24 36c-5.2 0-9.5-3.3-11.3-8l-6.5 5C9.7 39.7 16.3 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4 5.6l6.4 5.4C39.7 35.9 44 30.5 44 24c0-1.3-.1-2.7-.4-3.9z"/></svg>
            Continue with Google
          </button>
        </>}
        {popup === "cara" && <><h3 className="font-extrabold text-xl">▶ Cara Kerja</h3><div className="space-y-3 mt-4 text-sm"><p><b>1.</b> Cari ide yang lu suka di bawah</p><p><b>2.</b> Klik Like kalo suka, Join kalo serius</p><p><b>3.</b> Isi nama + WA, nanti dihubungi pemilik ide</p><p><b>4.</b> Ngobrol, bagi modal / tugas, jalanin bareng!</p></div><button onClick={() => { setPopup(null); scrollTo("ide") }} className="w-full bg-lime-300 py-3.5 rounded-full mt-5 font-bold">Cari Ide Sekarang →</button></>}
        {popup === "kirim" && <><h3 className="font-extrabold text-xl">+ Kirim Ide Usaha</h3><input value={nTitle} onChange={e => setNTitle(e.target.value)} placeholder="Judul ide, misal: Kopi Susu Gula Aren" className="w-full border p-3.5 rounded-2xl mt-4 outline-none" /><select value={nCat} onChange={e => setNCat(e.target.value)} className="w-full border p-3.5 rounded-2xl mt-2"><option>Kuliner</option><option>Minuman</option><option>Fashion</option><option>Digital</option><option>Lainnya</option></select><textarea value={nDesc} onChange={e => setNDesc(e.target.value)} placeholder="Ceritain ide lu, butuh partner apa?" className="w-full border p-3.5 rounded-2xl mt-2 outline-none" rows={3} /><button onClick={submitIde} className="w-full bg-lime-300 py-3.5 rounded-full mt-3 font-bold">Kirim Ide 🚀</button></>}
        {popup === "partner" && <><h3 className="font-extrabold text-xl">👥 Gabung Jadi Partner</h3><p className="text-sm text-slate-500 mt-1">Daftarin diri lu, biar pemilik ide bisa ngajak lu join.</p><input value={pName} onChange={e => setPName(e.target.value)} placeholder="Nama kamu" className="w-full border p-3.5 rounded-2xl mt-4" /><input value={pSkill} onChange={e => setPSkill(e.target.value)} placeholder="Skill kamu? Misal: Desain / Masak / Marketing" className="w-full border p-3.5 rounded-2xl mt-2" /><button onClick={() => { if (!pName) return showToast("Isi nama dulu!"); setPopup(null); showToast(`Mantap, ${pName}! Kamu terdaftar sebagai Partner (${pSkill || "Serabutan"}) 🎉`) }} className="w-full bg-[#0a2a4d] text-white py-3.5 rounded-full mt-3 font-bold">Daftar Jadi Partner</button></>}
        {popup === "join" && selected && <><h3 className="font-extrabold text-xl">Join: {selected.title}</h3><p className="text-sm text-slate-500 mt-1">Isi data lu, nanti pemilik ide hubungin lu via WA.</p><input value={fName} onChange={e => setFName(e.target.value)} placeholder="Nama kamu" className="w-full border p-3.5 rounded-2xl mt-4" /><input value={fWa} onChange={e => setFWa(e.target.value)} placeholder="Nomor WA, misal: 0812xxxx" className="w-full border p-3.5 rounded-2xl mt-2" /><textarea value={fMsg} onChange={e => setFMsg(e.target.value)} placeholder="Pesan buat pemilik ide (opsional)..." className="w-full border p-3.5 rounded-2xl mt-2" rows={2} /><button onClick={submitJoin} className="w-full bg-blue-600 text-white py-3.5 rounded-full mt-3 font-bold">Konfirmasi Join →</button></>}
        <button onClick={() => setPopup(null)} className="w-full mt-2 text-sm text-slate-400 py-2">Batal</button>
      </div></div>}
    </div>
  )
}