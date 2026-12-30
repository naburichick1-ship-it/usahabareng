"use client"
import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import IdeaCard from "../components/IdeaCard"
import IdeaDetail from "../components/IdeaDetail"
import { LoginPopup, AddIdeaPopup } from "../components/Popups"
import { DEFAULT_IDEAS, CATS } from "../data/ideas"
import type { Idea, Comment } from "../types/idea"
import { supabase } from "../lib/supabase"

export default function Home() {
  const [ideas, setIdeas] = useState<Idea[]>(DEFAULT_IDEAS)
  const [comments, setComments] = useState<Comment[]>([])
  const [search, setSearch] = useState("")
  const [cat, setCat] = useState("Semua")
  const [selected, setSelected] = useState<Idea | null>(null)
  const [user, setUser] = useState<any>(null)
  const [showLogin, setShowLogin] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [toast, setToast] = useState("")
  const [joined, setJoined] = useState<Record<string, boolean>>({})

  useEffect(() => { supabase.auth.getUser().then(({ data }) => setUser(data.user)) }, [])
  useEffect(() => { supabase.from("comments").select("*").then(({ data }) => { if (data) setComments(data.map((c: any) => ({ idea_id: c.idea_id, user_name: c.user_name, roles: c.roles ? c.roles.split(",") : [], content: c.content, time: "Baru saja" }))) }) }, [])
  function showToast(t: string) { setToast(t); setTimeout(() => setToast(""), 2500) }
  function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }) }
  function toggleLike(e: any, id: string) { e.stopPropagation(); setLiked(p => ({ ...p, [id]: !p[id] })); setIdeas(p => p.map(x => x.id === id ? { ...x, likes_count: x.likes_count + (liked[id] ? -1 : 1) } : x)) }
  function doJoin(e: any, id: string) { e?.stopPropagation(); if (joined[id]) { showToast("Kamu sudah join ide ini!"); return } setJoined(p => ({ ...p, [id]: true })); setIdeas(p => p.map(x => x.id === id ? { ...x, joins_count: x.joins_count + 1 } : x)); showToast("Berhasil Join! Cek detail untuk Kopdar.") }
  async function addIdea(d: any) { if (!d.title) return; const n: Idea = { id: Date.now().toString(), title: d.title, category: d.cat, description: d.description, likes_count: 0, joins_count: 1 }; setIdeas([n, ...ideas]); setShowAdd(false); showToast("Ide berhasil diposting!") }

  const filtered = ideas.filter(x => (cat === "Semua" || x.category === cat) && (x.title.toLowerCase().includes(search.toLowerCase()) || x.description.toLowerCase().includes(search.toLowerCase())))

  return (
    <div className="min-h-screen bg-[#f8f9f5]">
      <Navbar search={search} setSearch={setSearch} user={user} onLogin={() => setShowLogin(true)} onLogout={async () => { await supabase.auth.signOut(); setUser(null) }} scrollTo={scrollTo} />
      <Hero onStart={() => user ? setShowAdd(true) : setShowLogin(true)} onExplore={() => scrollTo("ide")} />
      <div id="ide" className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 py-12">
        <h2 className="text-2xl font-bold">Ide Usaha Terbaru</h2>
        <div className="flex gap-2 mt-4 flex-wrap">{CATS.map(c => (<button key={c} onClick={() => setCat(c)} className={`px-4 py-1.5 rounded-full text-sm font-bold ${cat === c ? "bg-green-700 text-white" : "bg-white border"}`}>{c}</button>))}</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">{filtered.map(idea => (<IdeaCard key={idea.id} idea={idea} liked={!!liked[idea.id]} onToggleLike={(e) => toggleLike(e, idea.id)} onOpen={() => setSelected(idea)} onJoin={(e) => doJoin(e, idea.id)} />))}</div>
      </div>
      <footer id="kontak" className="bg-[#0a2a4d] text-white text-center py-8 text-sm">Usaha Bareng © 2026 • Dibuat bareng-bareng di Bekasi</footer>
      {selected && <IdeaDetail idea={selected} comments={comments} setComments={setComments} user={user} onClose={() => setSelected(null)} onJoin={() => doJoin(null, selected.id)} showToast={showToast} />}
      {showLogin && <LoginPopup onClose={() => setShowLogin(false)} onLogin={(email) => { setUser({ email }); setShowLogin(false); showToast("Selamat datang!") }} />}
      {showAdd && <AddIdeaPopup onClose={() => setShowAdd(false)} onAdd={addIdea} />}
      {toast && <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-black text-white px-5 py-3 rounded-full text-sm font-bold z-[100]">{toast}</div>}
    </div>
  )
}