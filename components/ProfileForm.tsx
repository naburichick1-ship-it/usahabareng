"use client"
import { useState } from "react"
import { supabase } from "../lib/supabase"

export default function ProfileForm({ email, onDone, onClose }: { email: string, onDone: () => void, onClose: () => void }) {
  const [fullName, setFullName] = useState("")
  const [username, setUsername] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [location, setLocation] = useState("")
  const [social, setSocial] = useState("")
  const [bio, setBio] = useState("")
  const [photo, setPhoto] = useState("")
  const [loading, setLoading] = useState(false)

  function handlePhoto(e: any) {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { alert("Max 5 MB!"); return }
    setPhoto(URL.createObjectURL(file))
  }

  async function handleSubmit() {
    if (!fullName || !username || !phone || !location) { alert("Lengkapi yang ada bintang merah (*)!"); return }
    setLoading(true)
    const { error } = await supabase.from("profiles").upsert({
      email, full_name: fullName, username: username.replace("@", ""),
      phone, location, social_link: social, bio, photo_url: photo
    }, { onConflict: "email" })
    setLoading(false)
    if (error) { alert("Gagal simpan: " + error.message); return }
    onDone()
  }

  const input = "w-full border rounded-xl px-4 py-3 pl-11 text-sm outline-none focus:border-blue-600"
  const label = "font-bold text-sm mb-1 block"

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[90] p-4 overflow-y-auto">
      <div className="bg-white rounded-[24px] w-full max-w-[560px] p-6 my-8 shadow-xl">
        <div className="w-10 h-1.5 bg-blue-600 rounded-full mb-3" />
        <h2 className="text-[28px] font-extrabold leading-none">Create Your Account</h2>
        <p className="text-gray-500 text-sm mt-2">Join our professional network and unlock new opportunities</p>

        <label className="block mt-5 bg-blue-50 border border-dashed border-blue-200 rounded-xl py-6 text-center cursor-pointer">
          <input type="file" accept="image/jpg,image/jpeg,image/png" className="hidden" onChange={handlePhoto} />
          {photo ? <img src={photo} className="w-20 h-20 rounded-full object-cover mx-auto" /> : <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-3xl">📷</div>}
          <p className="font-bold mt-2">Upload Profile Photo</p>
          <p className="text-gray-500 text-xs">JPG / PNG • Max 5 MB</p>
          <p className="text-gray-500 text-xs">Foto profesional atau foto wajah yang jelas.</p>
        </label>

        <div className="mt-4 space-y-3">
          <div><label className={label}>Full Name <span className="text-red-500">*</span></label><div className="relative"><span className="absolute left-3 top-3">👤</span><input className={input} value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Masukkan nama lengkap" /></div></div>
          <div><label className={label}>Username <span className="text-red-500">*</span></label><div className="relative"><span className="absolute left-3 top-3">@</span><input className={input} value={username} onChange={e => setUsername(e.target.value)} placeholder="@username" /></div></div>
          <div><label className={label}>Email Address <span className="text-red-500">*</span></label><div className="relative"><span className="absolute left-3 top-3">✉️</span><input className={input} value={email} disabled placeholder="nama@email.com" /></div></div>
          <div><label className={label}>Phone / WhatsApp <span className="text-red-500">*</span></label><div className="relative"><span className="absolute left-3 top-3">📞</span><input className={input} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+62 8xx xxxx xxxx" /></div></div>
          <div><label className={label}>Password <span className="text-red-500">*</span></label><div className="relative"><span className="absolute left-3 top-3">🔒</span><input type={showPass ? "text" : "password"} className={input + " pr-10"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Buat password" /><button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5">{showPass ? "👁️" : "🙈"}</button></div></div>
          <div><label className={label}>Location <span className="text-red-500">*</span></label><div className="relative"><span className="absolute left-3 top-3">📍</span><input className={input} value={location} onChange={e => setLocation(e.target.value)} placeholder="Kota, Provinsi, Negara" /></div></div>
          <div><label className={label}>Social Media</label><div className="relative"><span className="absolute left-3 top-3">🔗</span><input className={input} value={social} onChange={e => setSocial(e.target.value)} placeholder="Link akun media sosial (opsional)" /></div></div>
          <div><label className={label}>About Me / Bio</label><div className="relative"><span className="absolute left-3 top-3">💬</span><textarea className={input + " min-h-[80px] pt-3"} value={bio} onChange={e => setBio(e.target.value)} placeholder="Ceritakan tentang diri Anda..." /></div></div>
        </div>

        <button onClick={handleSubmit} disabled={loading} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold mt-5">{loading ? "Menyimpan..." : "Create Account →"}</button>
        <button onClick={onClose} className="w-full text-gray-400 text-sm mt-2">Lewati dulu</button>
      </div>
    </div>
  )
}