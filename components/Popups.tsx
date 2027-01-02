"use client"
import { useState } from "react"
import { supabase } from "../lib/supabase"

export function LoginPopup({ onClose, onLogin }: { onClose: () => void, onLogin: (email: string) => void }) {
  const [loading, setLoading] = useState(false)

  async function loginGoogle() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    })
    if (error) { alert("Gagal login Google: " + error.message); setLoading(false) }
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] p-4" onClick={onClose}>
      <div className="bg-white rounded-[24px] p-6 w-full max-w-sm text-center shadow-2xl" onClick={e => e.stopPropagation()}>
        <h3 className="font-bold text-xl">Masuk ke Usaha Bareng</h3>
        <p className="text-sm text-gray-500 mt-1 mb-6">Login 1 klik pake Google, gak perlu inget password!</p>

        <button onClick={loginGoogle} disabled={loading} className="w-full bg-white border-2 border-gray-200 hover:border-gray-300 hover:shadow-md transition rounded-full py-3.5 font-bold flex items-center justify-center gap-3 disabled:opacity-50">
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" />
          {loading ? "Menghubungkan ke Google..." : "Lanjutkan dengan Google"}
        </button>

        <p className="text-[11px] text-gray-400 mt-4">Dengan lanjut, kamu setuju dengan Syarat & Ketentuan Usaha Bareng.</p>
        <button onClick={onClose} className="w-full text-xs text-slate-400 mt-3">Tutup</button>
      </div>
    </div>
  )
}

export function AddIdeaPopup({ onClose, onAdd }: { onClose: () => void, onAdd: (d: any) => void }) {
  const [title, setTitle] = useState(""); const [desc, setDesc] = useState(""); const [cat, setCat] = useState("Kuliner")
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
        <h3 className="font-bold text-xl">+ Buat Ide Usaha Baru</h3>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Judul ide, contoh: Kopi Keliling" className="w-full border rounded-full px-4 py-3 mt-4 text-sm outline-none" />
        <select value={cat} onChange={e => setCat(e.target.value)} className="w-full border rounded-full px-4 py-3 mt-2 text-sm outline-none"><option>Kuliner</option><option>Minuman</option><option>Fashion</option><option>Digital</option><option>Lainnya</option></select>
        <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Ceritain ide kamu..." className="w-full border rounded-2xl px-4 py-3 mt-2 text-sm outline-none h-24" />
        <button onClick={() => onAdd({ title, description: desc, category: cat })} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold mt-4">Posting Ide</button>
      </div>
    </div>
  )
}