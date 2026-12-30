"use client"

export default function Navbar({ search, setSearch, user, onLogin, onLogout, scrollTo }: {
  search: string
  setSearch: (v: string) => void
  user: any
  onLogin: () => void
  onLogout: () => void
  scrollTo: (id: string) => void
}) {
  return (
    <nav className="sticky top-0 bg-white/95 backdrop-blur z-40 border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
        <div className="font-extrabold text-xl cursor-pointer" onClick={() => scrollTo("beranda")}>🌱 Usaha <span className="text-green-600">Bareng</span></div>
        <div className="hidden md:flex gap-7 text-[14px] font-medium text-slate-600">
          <button onClick={() => scrollTo("beranda")} className="text-green-700 font-bold">Beranda</button>
          <button onClick={() => scrollTo("ide")}>Ide Usaha</button>
          <button onClick={() => scrollTo("partner")}>Partner</button>
          <button onClick={() => scrollTo("tentang")}>Tentang</button>
          <button onClick={() => scrollTo("kontak")}>Kontak</button>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-3 py-1.5">
            <span>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} onFocus={() => scrollTo("ide")} placeholder="Cari ide..." className="bg-transparent outline-none text-sm px-2 w-32" />
          </div>
          {user ? (
            <div className="flex items-center gap-2"><span className="text-sm font-bold">Halo, {user.email?.split('@')[0]}</span><button onClick={onLogout} className="text-xs underline">Logout</button></div>
          ) : (
            <button onClick={onLogin} className="bg-[#0a2a4d] text-white px-4 py-2 rounded-full text-sm font-semibold">Masuk</button>
          )}
        </div>
      </div>
    </nav>
  )
}