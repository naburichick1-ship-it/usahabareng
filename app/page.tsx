"use client"
import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import IdeaCard from "../components/IdeaCard"
import IdeaDetail from "../components/IdeaDetail"
import ProfileForm from "../components/ProfileForm"
import IdeBisnisForm from "../components/ide-bisnis/IdeBisnisForm"
import CariPartnerForm from "../components/cari-partner/CariPartnerForm"
import MyFreelanceForm from "../components/my-freelance/MyFreelanceForm"
import { LoginPopup } from "../components/Popups"
import { CATS } from "../data/ideas"
import type { Idea, Comment } from "../types/idea"
import { supabase } from "../lib/supabase"

export default function Home() {
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [comments, setComments] = useState<Comment[]>([])
  const [search, setSearch] = useState("")
  const [cat, setCat] = useState("Semua")
  const [selected, setSelected] = useState<Idea | null>(null)
  const [user, setUser] = useState<any>(null)
  const [showLogin, setShowLogin] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [showPartner, setShowPartner] = useState(false)
  const [showFreelance, setShowFreelance] = useState(false)
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  const [toast, setToast] = useState("")
  const [joined, setJoined] = useState<Record<string, boolean>>({})
  const [needProfile, setNeedProfile] = useState(false)

  async function loadIdeas() {
    const { data, error } = await supabase.from("ideas").select("*").order("created_at", { ascending: false })
    if (error || !data) return
    const { data: allComments } = await supabase.from("comments").select("idea_id")
    const countMap: Record<string, number> = {}
    allComments?.forEach((c: any) => { countMap[c.idea_id] = (countMap[c.idea_id] || 0) + 1 })
    setIdeas(data.map((x: any) => ({
      id: x.id, title: x.title, category: x.category || "Lainnya",
      description: x.description || "", image_url: x.image_url || "",
      likes_count: x.likes_count || 0, joins_count: x.joins_count || 0,
      comments_count: countMap[x.id] || 0, shares_count: x.shares_count || 0,
      problem: x.problem || "", target: x.target || "",
      format: x.format || "", pembeda: x.pembeda || "",
      revenue: x.revenue || "", modal: x.modal || "", partner: x.partner || "",
      user_email: x.user_email || "",
    })) as any)
  }

  async function loadComments() {
    const { data } = await supabase.from("comments").select("*").order("created_at", { ascending: true })
    if (data) setComments(data.map((c: any) => ({
      idea_id: c.idea_id, user_name: c.user_name,
      roles: c.roles ? c.roles.split(",").filter(Boolean) : [],
      content: c.content, time: "Baru saja"
    })))
  }

  useEffect(() => { loadIdeas(); loadComments() }, [])
  useEffect(() => { supabase.auth.getUser().then(({ data }) => setUser(data.user)) }, [])

  useEffect(() => {
    if (!user?.email) { setNeedProfile(false); return }
    supabase.from("profiles").select("id").eq("email", user.email).single().then(({ data }) => {
      if (!data) setNeedProfile(true)
      else setNeedProfile(false)
    })
  }, [user])

  useEffect(() => {
    if (!user) return
    const email = user.email || "anon"
    supabase.from("idea_likes").select("idea_id").eq("user_email", email).then(({ data }) => {
      const m: Record<string, boolean> = {}
      data?.forEach((r: any) => m[r.idea_id] = true); setLiked(m)
    })
    supabase.from("idea_saves").select("idea_id").eq("user_email", email).then(({ data }) => {
      const m: Record<string, boolean> = {}
      data?.forEach((r: any) => m[r.idea_id] = true); setSaved(m)
    })
  }, [user])

  function showToast(t: string) { setToast(t); setTimeout(() => setToast(""), 2500) }
  function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }) }
  function goToForm() { if (!user) { setShowLogin(true); return }; setShowForm(true) }
  function goToPartner() { if (!user) { setShowLogin(true); return }; setShowPartner(true) }
  function goToFreelance() { if (!user) { setShowLogin(true); return }; setShowFreelance(true) }

  async function toggleLike(e: any, id: string) {
    e.stopPropagation()
    if (!user) { setShowLogin(true); return }
    const already = liked[id]; const email = user.email || "anon"
    if (already) await supabase.from("idea_likes").delete().eq("idea_id", id).eq("user_email", email)
    else await supabase.from("idea_likes").insert({ idea_id: id, user_email: email })
    const target = ideas.find(x => x.id === id)
    if (target) {
      const newCount = target.likes_count + (already ? -1 : 1)
      await supabase.from("ideas").update({ likes_count: newCount }).eq("id", id)
      setIdeas(p => p.map(x => x.id === id ? { ...x, likes_count: newCount } : x))
    }
    setLiked(p => ({ ...p, [id]: !already }))
  }

  async function toggleSave(e: any, id: string) {
    e.stopPropagation()
    if (!user) { setShowLogin(true); return }
    const email = user.email || "anon"
    if (saved[id]) await supabase.from("idea_saves").delete().eq("idea_id", id).eq("user_email", email)
    else { await supabase.from("idea_saves").insert({ idea_id: id, user_email: email }); showToast("Disimpan!") }
    setSaved(p => ({ ...p, [id]: !p[id] }))
  }

  async function handleShare(id: string) {
    const target = ideas.find(x => x.id === id)
    if (!target) return
    const newCount = ((target as any).shares_count || 0) + 1
    await supabase.from("ideas").update({ shares_count: newCount }).eq("id", id)
    setIdeas(p => p.map(x => x.id === id ? { ...x, shares_count: newCount } as any : x))
  }

  async function doJoin(e: any, id: string) {
    e?.stopPropagation()
    if (!user) { setShowLogin(true); return }
    if (joined[id]) { showToast("Kamu sudah join ide ini!"); return }
    const email = user.email || "anon"
    const { error } = await supabase.from("idea_joins").insert({ idea_id: id, user_email: email })
    if (error) { showToast("Kamu sudah join ide ini!"); setJoined(p => ({ ...p, [id]: true })); return }
    const target = ideas.find(x => x.id === id)
    if (target) {
      const newCount = target.joins_count + 1
      await supabase.from("ideas").update({ joins_count: newCount }).eq("id", id)
      setIdeas(p => p.map(x => x.id === id ? { ...x, joins_count: newCount } : x))
    }
    setJoined(p => ({ ...p, [id]: true })); showToast("Berhasil Join!")
  }

  const filtered = ideas.filter(x => (cat === "Semua" || x.category === cat) && (x.title.toLowerCase().includes(search.toLowerCase()) || x.description.toLowerCase().includes(search.toLowerCase())))
  const totalIdeas = ideas.length
  const totalPartner = ideas.reduce((sum, x) => sum + (x.joins_count || 0), 0)
  const totalJalan = ideas.filter(x => (x.joins_count || 0) > 0).length

  return (
    <div className="min-h-screen bg-[#f8f9f5]">
      <Navbar search={search} setSearch={setSearch} user={user} onLogin={() => setShowLogin(true)} onLogout={async () => { await supabase.auth.signOut(); setUser(null) }} scrollTo={scrollTo} />
      <Hero onStart={goToForm} onExplore={() => scrollTo("ide")} onPartner={goToPartner} onFreelance={goToFreelance} totalIdeas={totalIdeas} totalPartner={totalPartner} totalJalan={totalJalan} />

      {user && needProfile && (
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 mt-6">
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="font-extrabold text-lg">Lengkapi Profil Kamu 👋</h3>
              <p className="text-gray-600 text-sm">Biar orang lain kenal kamu dan bisa ajak kolaborasi.</p>
            </div>
            <button onClick={() => setShowProfile(true)} className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap">
              Buat Akun / Lengkapi Profil →
            </button>
          </div>
        </div>
      )}

      <div id="ide" className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 py-12">
        <h2 className="text-2xl font-bold">Ide Usaha Terbaru</h2>
        <div className="flex gap-2 mt-4 flex-wrap">
          {CATS.map(c => (<button key={c} onClick={() => setCat(c)} className={`px-4 py-1.5 rounded-full text-sm font-bold ${cat === c ? "bg-green-700 text-white" : "bg-white border"}`}>{c}</button>))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
          {filtered.map(idea => (
            <IdeaCard key={idea.id} idea={idea} liked={!!liked[idea.id]} saved={!!saved[idea.id]}
              onToggleLike={(e: any) => toggleLike(e, idea.id)}
              onToggleSave={(e: any) => toggleSave(e, idea.id)}
              onComment={() => setSelected(idea)} onOpen={() => setSelected(idea)} onJoin={(e: any) => doJoin(e, idea.id)}
              onShare={(id: string) => handleShare(id)} />
          ))}
        </div>
      </div>
      {filtered.length === 0 && <p className="text-center text-gray-500 mt-10">Belum ada ide di kategori ini</p>}
      <footer id="kontak" className="bg-[#0a2a4d] text-white text-center py-8 text-sm">Usaha Bareng © 2026 • Dibuat bareng-bareng di Bekasi</footer>
      {selected && <IdeaDetail idea={selected} comments={comments} setComments={setComments} user={user} onClose={() => { setSelected(null); loadIdeas(); loadComments() }} onJoin={() => doJoin(null, selected.id)} showToast={showToast} />}
      {showLogin && <LoginPopup onClose={() => setShowLogin(false)} onLogin={(email) => { setUser({ email }); setShowLogin(false); showToast("Selamat datang!") }} />}
      {showForm && <IdeBisnisForm user={user} onLogin={() => setShowLogin(true)} onPublished={(newIdea) => setIdeas(p => [newIdea, ...p])} onShowToast={showToast} onGoToIde={() => scrollTo("ide")} onClose={() => setShowForm(false)} />}
      {showPartner && <CariPartnerForm user={user} onLogin={() => setShowLogin(true)} onShowToast={showToast} onClose={() => setShowPartner(false)} />}
      {showFreelance && <MyFreelanceForm user={user} onLogin={() => setShowLogin(true)} onShowToast={showToast} onClose={() => setShowFreelance(false)} />}
      {showProfile && user && <ProfileForm email={user.email} onClose={() => setShowProfile(false)} onDone={() => { setShowProfile(false); showToast("Profil lengkap! Selamat datang!") }} />}
      {toast && <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-black text-white px-5 py-3 rounded-full text-sm font-bold z-[100]">{toast}</div>}
    </div>
  )
}