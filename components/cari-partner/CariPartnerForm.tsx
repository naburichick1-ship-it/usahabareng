"use client"
import { useState } from "react"
import { supabase } from "../../lib/supabase"

type Props = {
  user: any
  onLogin: () => void
  onShowToast: (msg: string) => void
  onClose: () => void
}

const BIDANG = ["F&B", "Fashion", "Teknologi", "Jasa", "Edukasi", "Kesehatan", "Agri", "Lainnya"]
const SKEMA = ["Bagi hasil", "Penyertaan modal / kepemilikan saham", "Modal + operasional", "Negosiasi / fleksibel"]

export default function CariPartnerForm({ user, onLogin, onShowToast, onClose }: Props) {
  const [form, setForm] = useState({
    nama_usaha: "", bidang_usaha: "", lokasi_usaha: "", lama_usaha: "",
    cerita_usaha: "", tujuan: "", kontribusi: "",
    skema_kerjasama: "Bagi hasil", foto_usaha: ""
  })
  const [agree, setAgree] = useState(false)
  const [loading, setLoading] = useState(false)
  const setF = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  async function submitPartner(e: any) {
    e.preventDefault()
    if (!user) { onLogin(); return }
    if (!form.nama_usaha.trim()) { onShowToast("Nama usaha wajib diisi!"); return }
    if (!agree) { onShowToast("Centang pernyataan dulu ya!"); return }

    setLoading(true)
    const { error } = await supabase.from("cari_partner").insert({
      nama_usaha: form.nama_usaha,
      bidang_usaha: form.bidang_usaha,
      lokasi_usaha: form.lokasi_usaha,
      lama_usaha: form.lama_usaha,
      cerita_usaha: form.cerita_usaha,
      tujuan: form.tujuan,
      kontribusi: form.kontribusi,
      skema_kerjasama: form.skema_kerjasama,
      foto_usaha: form.foto_usaha,
      user_email: user.email || ""
    })
    setLoading(false)

    if (!error) {
      onShowToast("Penawaran partner berhasil diterbitkan!")
      onClose()
    } else {
      console.log(error)
      onShowToast("Gagal terbitkan, coba lagi")
    }
  }

  const inputCls = "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white placeholder:text-gray-400"
  const labelCls = "font-bold text-sm text-gray-800"
  const hintCls = "text-xs text-gray-500"

  return (
    <div className="fixed inset-0 bg-black/50 z-[90] flex justify-center items-start overflow-y-auto p-4" onClick={onClose}>
      <form onSubmit={submitPartner} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-xl w-full max-w-[720px] p-5 md:p-6 space-y-6 my-8 relative">

        <button type="button" onClick={onClose} className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 w-8 h-8 rounded-full font-bold">✕</button>

        <div>
          <h2 className="text-xl font-extrabold">Cari Partner</h2>
          <p className="text-xs text-gray-500 mt-1">Cari teman berjuang dan agen berkembang? Temukan partner yang tepat untuk mengembangkan bisnis Anda.</p>
        </div>

        {/* 1. PROFIL USAHA */}
        <div className="space-y-3">
          <p className="font-bold">1. Profil Usaha</p>

          <div>
            <label className={labelCls}>Nama usaha</label>
            <input className={inputCls + " mt-1"} value={form.nama_usaha} onChange={e => setF("nama_usaha", e.target.value)} placeholder="Contoh: Berkah Laundry" />
          </div>

          <div>
            <label className={labelCls}>Bidang usaha</label>
            <select className={inputCls + " mt-1"} value={form.bidang_usaha} onChange={e => setF("bidang_usaha", e.target.value)}>
              <option value="">Pilih bidang usaha</option>
              {BIDANG.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div>
            <label className={labelCls}>Lokasi usaha</label>
            <input className={inputCls + " mt-1"} value={form.lokasi_usaha} onChange={e => setF("lokasi_usaha", e.target.value)} placeholder="Kota / Kabupaten" />
          </div>

          <div>
            <label className={labelCls}>Lama usaha berjalan</label>
            <select className={inputCls + " mt-1"} value={form.lama_usaha} onChange={e => setF("lama_usaha", e.target.value)}>
              <option value="">Pilih lama usaha berjalan</option>
              <option value="Baru mau mulai">Baru mau mulai</option>
              <option value="< 6 bulan">&lt; 6 bulan</option>
              <option value="6 - 12 bulan">6 - 12 bulan</option>
              <option value="1 - 3 tahun">1 - 3 tahun</option>
              <option value="> 3 tahun">&gt; 3 tahun</option>
            </select>
          </div>
        </div>

        {/* 2. TEMAN USAHA */}
        <div className="space-y-3">
          <p className="font-bold">2. Teman Usaha</p>

          <div>
            <label className={labelCls}>Ceritakan singkat usaha Anda</label>
            <p className={hintCls}>Jelaskan produk atau jasa, kondisi usaha, dan kendala yang dihadapi.</p>
            <textarea rows={3} className={inputCls + " mt-1"} value={form.cerita_usaha} onChange={e => setF("cerita_usaha", e.target.value)} placeholder="Jelaskan produk atau jasa, kondisi usaha, dan kendala yang dihadapi." />
          </div>

          <div>
            <label className={labelCls}>Apa tujuan pengembangan usaha?</label>
            <p className={hintCls}>Contoh: Membuka cabang baru, menambah kapasitas produksi, atau memperluas pasar.</p>
            <textarea rows={2} className={inputCls + " mt-1"} value={form.tujuan} onChange={e => setF("tujuan", e.target.value)} placeholder="Contoh: Membuka cabang baru, menambah kapasitas produksi, atau memperluas pasar." />
          </div>

          <div>
            <label className={labelCls}>Apa kontribusi yang ditawarkan?</label>
            <p className={hintCls}>Contoh: Tambahan modal, pengalaman bisnis, dan bantuan operasional.</p>
            <textarea rows={2} className={inputCls + " mt-1"} value={form.kontribusi} onChange={e => setF("kontribusi", e.target.value)} placeholder="Contoh: Tambahan modal, pengalaman bisnis, dan bantuan operasional." />
          </div>
        </div>

        {/* 3. MODAL & KERJA SAMA */}
        <div className="space-y-3">
          <p className="font-bold">4. Modal & Kerja Sama</p>

          <div>
            <label className={labelCls}>Skema kerja sama yang diinginkan</label>
            <div className="space-y-2 mt-2">
              {SKEMA.map(s => (
                <label key={s} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="radio" name="skema" checked={form.skema_kerjasama === s} onChange={() => setF("skema_kerjasama", s)} className="w-4 h-4 accent-blue-600" />
                  {s}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className={labelCls}>Foto usaha</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center mt-1">
              <p className="text-2xl">📸</p>
              <p className="text-sm font-bold mt-1">Unggah foto usaha</p>
              <p className="text-xs text-gray-500">Foto produk, tempat, atau tim Anda (opsional)</p>
              <input className={inputCls + " mt-3"} value={form.foto_usaha} onChange={e => setF("foto_usaha", e.target.value)} placeholder="Tempel link foto / Google Drive (opsional)" />
            </div>
          </div>
        </div>

        <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
          <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} className="w-4 h-4 mt-0.5 accent-blue-600" />
          Saya menyatakan usaha ini sudah berjalan dan informasi yang diberikan benar.
        </label>

        <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg">
          {loading ? "Menerbitkan..." : "Terbitkan Penawaran"}
        </button>
        <p className="text-center text-[11px] text-gray-400">Dengan menekan Terbitkan, kamu setuju untuk dihubungi oleh calon partner.</p>
      </form>
    </div>
  )
}