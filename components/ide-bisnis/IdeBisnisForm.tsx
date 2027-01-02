"use client"
import { useState } from "react"
import { supabase } from "../../lib/supabase"

const CATS = ["F&B", "Fashion", "Teknologi", "Jasa", "Edukasi", "Kesehatan", "Agri", "Lainnya"]

type Props = {
  user: any
  onLogin: () => void
  onPublished: (newIdea: any) => void
  onShowToast: (msg: string) => void
  onGoToIde: () => void
  onClose: () => void
}

export default function IdeBisnisForm({ user, onLogin, onPublished, onShowToast, onGoToIde, onClose }: Props) {
  const [form, setForm] = useState({
    title: "", problem: "", target: "",
    format: "", pembeda: "",
    revenue: "", modal: "", partner: "",
    cat: "Lainnya"
  })
  const [loading, setLoading] = useState(false)
  const setF = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  async function submitIde(e: any) {
    e.preventDefault()
    if (!user) { onLogin(); return }
    if (!form.title.trim()) { onShowToast("Judul ide wajib diisi!"); return }

    setLoading(true)
    const { data, error } = await supabase.from("ideas").insert({
      title: form.title,
      category: form.cat,
      description: form.problem,
      problem: form.problem,
      target: form.target,
      format: form.format,
      pembeda: form.pembeda,
      revenue: form.revenue,
      modal: form.modal,
      partner: form.partner,
      user_email: user.email || "",
      likes_count: 0, joins_count: 0, shares_count: 0
    }).select().single()

    setLoading(false)
    if (!error && data) {
      onPublished(data)
      setForm({ title: "", problem: "", target: "", format: "", pembeda: "", revenue: "", modal: "", partner: "", cat: "Lainnya" })
      onShowToast("Ide berhasil diterbitkan!")
      onClose()
      onGoToIde()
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
      <form onSubmit={submitIde} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-xl w-full max-w-[720px] p-5 md:p-6 space-y-6 my-8 relative">

        <button type="button" onClick={onClose} className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 w-8 h-8 rounded-full font-bold">✕</button>
        <h2 className="text-xl font-extrabold">Buat ide bisnis</h2>

        <div>
          <p className="font-bold">1. Judul</p>
          <label className={labelCls}>Judul ide</label>
          <p className={hintCls}>Sebut apa yang dibuat dan untuk siapa.</p>
          <input className={inputCls + " mt-1"} value={form.title} onChange={e => setF("title", e.target.value)} placeholder="Contoh: Politik 60 Detik Untuk Pemilih Muda" />
          <div className="flex gap-2 mt-3 flex-wrap">
            <span className="text-xs font-bold text-gray-600">Kategori:</span>
            {CATS.map(c => (
              <button type="button" key={c} onClick={() => setF("cat", c)} className={`px-3 py-1 rounded-full text-xs font-bold ${form.cat === c ? "bg-green-700 text-white" : "bg-gray-100"}`}>{c}</button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-bold">2. Peluang</p>
          <label className={labelCls}>Masalah yang dilihat</label>
          <p className={hintCls}>Apa yang belum terpenuhi?</p>
          <textarea rows={2} className={inputCls + " mt-1"} value={form.problem} onChange={e => setF("problem", e.target.value)} placeholder="Contoh: anak muda ingin paham isu politik, tapi beritanya panjang dan rumit" />
          <label className={labelCls + " block mt-4"}>Target</label>
          <p className={hintCls}>Siapa yang dituju?</p>
          <input className={inputCls + " mt-1"} value={form.target} onChange={e => setF("target", e.target.value)} placeholder="Contoh: usia 17-30 tahun" />
        </div>

        <div>
          <p className="font-bold">3. Strategi</p>
          <label className={labelCls}>Cara menjalankan</label>
          <p className={hintCls}>Format, jadwal, dan platform.</p>
          <input className={inputCls + " mt-1"} value={form.format} onChange={e => setF("format", e.target.value)} placeholder="Contoh: 4 video pendek per minggu di TikTok dan YouTube Shorts" />
          <label className={labelCls + " block mt-4"}>Pembeda</label>
          <p className={hintCls}>Kenapa orang memilih Anda?</p>
          <input className={inputCls + " mt-1"} value={form.pembeda} onChange={e => setF("pembeda", e.target.value)} placeholder="Contoh: netral, pakai data, sumber ditampilkan" />
        </div>

        <div>
          <p className="font-bold">4. Jalan uang</p>
          <label className={labelCls}>Sumber pemasukan</label>
          <p className={hintCls}>Dari mana uang masuk, dan kapan?</p>
          <input className={inputCls + " mt-1"} value={form.revenue} onChange={e => setF("revenue", e.target.value)} placeholder="Contoh: sponsor, jasa pembuatan konten edukasi, kelas online" />
          <label className={labelCls + " block mt-4"}>Modal awal (Rp)</label>
          <p className={hintCls}>Perkiraan biaya untuk mulai.</p>
          <input inputMode="numeric" className={inputCls + " mt-1"} value={form.modal} onChange={e => setF("modal", e.target.value)} placeholder="Contoh: 3.000.000" />
          <label className={labelCls + " block mt-4"}>Partner yang dicari</label>
          <p className={hintCls}>Boleh dikosongkan.</p>
          <input className={inputCls + " mt-1"} value={form.partner} onChange={e => setF("partner", e.target.value)} placeholder="Contoh: editor video, periset" />
        </div>

        <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg">
          {loading ? "Menerbitkan..." : "Terbitkan ide"}
        </button>
        {!user && <p className="text-center text-xs text-gray-500">Login dulu untuk menerbitkan ide.</p>}
      </form>
    </div>
  )
}