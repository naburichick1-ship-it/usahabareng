"use client"
import { useState, useEffect } from "react"
import { supabase } from "../../lib/supabase"

type Props = { user: any, onLogin: () => void, onShowToast: (msg: string) => void, onClose: () => void }
type Karya = { judul: string, foto: string }

export default function MyFreelanceForm({ user, onLogin, onShowToast, onClose }: Props) {
  // 1. PROFIL
  const [nama, setNama] = useState("")
  const [role, setRole] = useState("")
  const [lokasi, setLokasi] = useState("")
  const [foto, setFoto] = useState("")
  // 2. ABOUT
  const [about, setAbout] = useState("")
  // 3. SKILLS
  const [skills, setSkills] = useState<string[]>([])
  const [skillInput, setSkillInput] = useState("")
  // 4. KARYA
  const [karya, setKarya] = useState<Karya[]>([])
  const [karyaJudul, setKaryaJudul] = useState("")
  const [karyaFoto, setKaryaFoto] = useState("")
  // 5. USAHA
  const [namaUsaha, setNamaUsaha] = useState("")
  const [deskripsiUsaha, setDeskripsiUsaha] = useState("")
  // 6. EXPERIENCE & INFO
  const [pengalaman, setPengalaman] = useState("")
  const [pendidikan, setPendidikan] = useState("")
  const [bahasa, setBahasa] = useState("")
  const [website, setWebsite] = useState("")
  const [loading, setLoading] = useState(false)

  // AUTO-ISI DARI AKUN + LOAD DATA LAMA
  useEffect(() => {
    if (!user?.email) return
    supabase.from("profiles").select("*").eq("email", user.email).single().then(({ data }) => {
      if (!data) return
      if (!nama) setNama(data.name || data.nama || data.username || "")
      if (!lokasi) setLokasi(data.lokasi || data.location || data.city || "")
      if (!about) setAbout(data.bio || "")
      if (skills.length === 0 && data.skills) setSkills(data.skills.split(",").map((s: string) => s.trim()).filter(Boolean))
    })
    supabase.from("freelance_profiles").select("*").eq("user_email", user.email).single().then(({ data }) => {
      if (!data) return
      setNama(data.nama || ""); setRole(data.role || ""); setLokasi(data.lokasi || "")
      setFoto(data.foto || ""); setAbout(data.about || "")
      setSkills((data.skills || "").split(",").map((s: string) => s.trim()).filter(Boolean))
      try { setKarya(JSON.parse(data.karya || "[]")) } catch { setKarya([]) }
      setNamaUsaha(data.nama_usaha || ""); setDeskripsiUsaha(data.deskripsi_usaha || data.usaha || "")
      setPengalaman(data.pengalaman || ""); setPendidikan(data.pendidikan || "")
      setBahasa(data.bahasa || ""); setWebsite(data.website || "")
    })
  }, [user])

  // PROGRESS BAR - 65% KAYA GAMBAR
  const totalField = 10
  let terisi = 0
  if (nama) terisi++; if (role) terisi++; if (lokasi) terisi++; if (foto) terisi++
  if (about) terisi++; if (skills.length > 0) terisi++; if (karya.length > 0) terisi++
  if (namaUsaha) terisi++; if (pengalaman) terisi++; if (website) terisi++
  const progress = Math.round((terisi / totalField) * 100)

  function tambahSkill() {
    const s = skillInput.trim()
    if (!s) return
    if (!skills.includes(s)) setSkills([...skills, s])
    setSkillInput("")
  }

  function tambahKarya() {
    if (!karyaJudul.trim()) { onShowToast("Judul karya wajib diisi!"); return }
    setKarya([...karya, { judul: karyaJudul, foto: karyaFoto }])
    setKaryaJudul(""); setKaryaFoto("")
  }

  async function submit(e: any) {
    e.preventDefault()
    if (!user) { onLogin(); return }
    if (!nama.trim()) { onShowToast("Nama wajib diisi!"); return }
    setLoading(true)
    const { error } = await supabase.from("freelance_profiles").upsert({
      user_email: user.email || "", nama, role, lokasi, foto, about,
      skills: skills.join(", "), karya: JSON.stringify(karya),
      nama_usaha: namaUsaha, deskripsi_usaha: deskripsiUsaha, usaha: deskripsiUsaha,
      pengalaman, pendidikan, bahasa, website, available: true
    }, { onConflict: "user_email" })
    setLoading(false)
    if (!error) { onShowToast("Etalase kamu berhasil disimpan!"); onClose() }
    else { console.log(error); onShowToast("Gagal simpan, coba lagi") }
  }

  const inputCls = "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-orange-500 bg-white placeholder:text-gray-400"
  const labelCls = "font-bold text-sm text-gray-800"
  const hintCls = "text-xs text-gray-500"

  return (
    <div className="fixed inset-0 bg-black/50 z-[90] flex justify-center items-start overflow-y-auto p-4" onClick={onClose}>
      <form onSubmit={submit} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-xl w-full max-w-[720px] p-5 md:p-6 space-y-6 my-8 relative">
        <button type="button" onClick={onClose} className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 w-8 h-8 rounded-full font-bold">✕</button>

        <div>
          <h2 className="text-xl font-extrabold">My Freelance</h2>
          <p className="text-xs text-gray-500 mt-1">Pamerin siapa kamu - skill, karya, & usaha kamu.</p>
        </div>

        {/* PROGRESS */}
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
          <div className="flex justify-between text-sm">
            <p className="font-bold">Lengkapi etalase kamu...</p>
            <p className="font-extrabold text-orange-500">{progress}%</p>
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2 overflow-hidden">
            <div className="bg-orange-500 h-full transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-gray-500 mt-1">Semakin lengkap, semakin banyak yang hubungi kamu!</p>
        </div>

        {/* 1. PROFIL KAMU */}
        <div className="space-y-3">
          <p className="font-bold">1. Profil Kamu</p>
          <div>
            <label className={labelCls}>Nama</label>
            <input className={inputCls + " mt-1"} value={nama} onChange={e => setNama(e.target.value)} placeholder="Contoh: Nabila Putri" />
          </div>
          <div>
            <label className={labelCls}>Role</label>
            <input className={inputCls + " mt-1"} value={role} onChange={e => setRole(e.target.value)} placeholder="Contoh: Graphic Designer & Brand Specialist" />
          </div>
          <div>
            <label className={labelCls}>Lokasi</label>
            <input className={inputCls + " mt-1"} value={lokasi} onChange={e => setLokasi(e.target.value)} placeholder="Contoh: Jakarta" />
          </div>
          <div>
            <label className={labelCls}>Link Foto</label>
            <p className={hintCls}>Paste link foto profil kamu.</p>
            <input className={inputCls + " mt-1"} value={foto} onChange={e => setFoto(e.target.value)} placeholder="https://..." />
          </div>
          {/* PREVIEW FOTO - KAYA GAMBAR */}
          {foto && (
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
              <img src={foto} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <p className="font-bold text-sm">{nama || "Nama Kamu"} {role && <span className="font-normal text-gray-500">• {role}</span>}</p>
                <p className="text-xs text-gray-500">📍 {lokasi || "Lokasi"} • 🟢 Available</p>
              </div>
            </div>
          )}
        </div>

        {/* 2. ABOUT */}
        <div>
          <p className="font-bold">2. About</p>
          <label className={labelCls}>Ceritain siapa kamu</label>
          <textarea rows={4} maxLength={500} className={inputCls + " mt-1"} value={about} onChange={e => setAbout(e.target.value)} placeholder="Contoh: Gue bantu UMKM bikin desain yang clean & gampang dipake..." />
          <p className="text-right text-xs text-gray-400 mt-1">{about.length} / 500</p>
        </div>

        {/* 3. SKILLS */}
        <div>
          <p className="font-bold">3. Skills</p>
          <label className={labelCls}>Skill kamu</label>
          <div className="flex gap-2 mt-1">
            <input className={inputCls} value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); tambahSkill() } }} placeholder="Contoh: Photoshop" />
            <button type="button" onClick={tambahSkill} className="bg-orange-500 text-white px-4 rounded-lg font-bold text-sm shrink-0">+ Tambah</button>
          </div>
          <div className="flex gap-2 flex-wrap mt-2">
            {skills.map(s => (
              <span key={s} className="bg-orange-50 border border-orange-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                {s} <button type="button" onClick={() => setSkills(skills.filter(x => x !== s))} className="text-red-500 font-extrabold">✕</button>
              </span>
            ))}
          </div>
        </div>

        {/* 4. KARYA */}
        <div className="space-y-3">
          <p className="font-bold">4. Karya</p>
          <div>
            <label className={labelCls}>Judul Karya</label>
            <input className={inputCls + " mt-1"} value={karyaJudul} onChange={e => setKaryaJudul(e.target.value)} placeholder="Contoh: Brand Identity Kopi Senja" />
          </div>
          <div>
            <label className={labelCls}>Link Foto Karya</label>
            <input className={inputCls + " mt-1"} value={karyaFoto} onChange={e => setKaryaFoto(e.target.value)} placeholder="https://... foto karya kamu" />
          </div>
          <button type="button" onClick={tambahKarya} className="w-full border-2 border-dashed border-orange-300 text-orange-600 font-bold py-2.5 rounded-lg text-sm">+ Tambah Karya</button>
          {/* LIST KARYA */}
          <div className="grid grid-cols-2 gap-3">
            {karya.map((k, i) => (
              <div key={i} className="border rounded-xl overflow-hidden relative">
                {k.foto ? <img src={k.foto} className="w-full h-[100px] object-cover" /> : <div className="w-full h-[100px] bg-gray-100 flex items-center justify-center text-3xl">🖼️</div>}
                <p className="font-bold text-xs p-2">{k.judul}</p>
                <button type="button" onClick={() => setKarya(karya.filter((_, j) => j !== i))} className="absolute top-1 right-1 bg-white w-6 h-6 rounded-full text-xs font-bold shadow">✕</button>
              </div>
            ))}
          </div>
        </div>

        {/* 5. USAHANYA */}
        <div className="space-y-3">
          <p className="font-bold">5. Usahanya</p>
          <div>
            <label className={labelCls}>Nama Usaha</label>
            <input className={inputCls + " mt-1"} value={namaUsaha} onChange={e => setNamaUsaha(e.target.value)} placeholder="Contoh: Studio Nabila" />
          </div>
          <div>
            <label className={labelCls}>Deskripsi Usaha</label>
            <textarea rows={2} className={inputCls + " mt-1"} value={deskripsiUsaha} onChange={e => setDeskripsiUsaha(e.target.value)} placeholder="Contoh: Jasa desain untuk UMKM, udah jalan 2 tahun..." />
          </div>
        </div>

        {/* 6. EXPERIENCE & INFO */}
        <div className="space-y-3">
          <p className="font-bold">6. Experience & Info</p>
          <div>
            <label className={labelCls}>Pengalaman Kerja</label>
            <input className={inputCls + " mt-1"} value={pengalaman} onChange={e => setPengalaman(e.target.value)} placeholder="Contoh: Senior Designer (2022 - Sekarang)" />
          </div>
          <div>
            <label className={labelCls}>Pendidikan</label>
            <input className={inputCls + " mt-1"} value={pendidikan} onChange={e => setPendidikan(e.target.value)} placeholder="Contoh: S1 Desain Komunikasi Visual" />
          </div>
          <div>
            <label className={labelCls}>Bahasa</label>
            <input className={inputCls + " mt-1"} value={bahasa} onChange={e => setBahasa(e.target.value)} placeholder="Contoh: Indonesia, English" />
          </div>
          <div>
            <label className={labelCls}>Website</label>
            <input className={inputCls + " mt-1"} value={website} onChange={e => setWebsite(e.target.value)} placeholder="Contoh: www.studionabila.com" />
          </div>
        </div>

        <button type="submit" disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg">
          {loading ? "Menyimpan..." : "✅ Simpan Etalase Saya"}
        </button>
      </form>
    </div>
  )
}