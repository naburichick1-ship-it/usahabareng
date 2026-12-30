"use client"
import { useState } from "react"

export function LoginPopup({ onClose, onLogin }: { onClose: () => void, onLogin: (email: string) => void }) {
  const [email, setEmail] = useState("")
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <h3 className="font-bold text-xl text-center">Masuk ke Usaha Bareng</h3>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email kamu" className="w-full border rounded-full px-4 py-3 mt-4 text-sm outline-none" />
        <input type="password" placeholder="Password" className="w-full border rounded-full px-4 py-3 mt-2 text-sm outline-none" />
        <button onClick={() => onLogin(email || "user@gmail.com")} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold mt-4">Masuk</button>
        <button onClick={onClose} className="w-full text-xs text-slate-400 mt-2">Tutup</button>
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