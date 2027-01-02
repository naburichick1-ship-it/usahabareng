"use client"
import { useState } from "react"
import type { Idea, Comment } from "../types/idea"
import { ALL_ROLES, ROLE_COLOR } from "../types/idea"
import { IMAGES } from "../data/ideas"
import { supabase } from "../lib/supabase"

export default function IdeaDetail({ idea, comments, setComments, user, onClose, onJoin, showToast }: {
  idea: Idea; comments: Comment[]; setComments: (c: Comment[]) => void; user: any; onClose: () => void; onJoin: () => void; showToast: (t: string) => void
}) {
  const [newComment, setNewComment] = useState("")
  const [myRoles, setMyRoles] = useState<string[]>([])
  const initials = (n: string) => n.split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase()
  function toggleRole(r: string) { setMyRoles(p => p.includes(r) ? p.filter(x => x !== r) : [...p, r]) }

  async function sendComment() {
    if (!newComment.trim()) return
    const name = user?.email?.split('@')[0] || "AR"
    const text = newComment
    const c: Comment = { idea_id: idea.id, user_name: name, roles: myRoles, content: text, time: "Baru saja" }
    setComments([...comments, c])
    setNewComment(""); setMyRoles([])
    const { error } = await supabase.from("comments").insert({ idea_id: idea.id, user_name: name, roles: myRoles.join(","), content: text })
    if (error) console.log("COMMENT ERROR:", error)
  }

  const list = comments.filter(c => c.idea_id === idea.id)

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-5">
          <div className="flex flex-col md:flex-row gap-5">
            <div className="relative md:w-1/2"><img src={IMAGES[idea.title] || "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"} className="rounded-2xl h-60 w-full object-cover" /></div>
            <div className="flex-1">
              <div className="flex justify-between"><span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-md font-bold">{idea.category}</span><button onClick={onClose} className="bg-gray-100 w-8 h-8 rounded-full">✕</button></div>
              <h2 className="text-3xl font-bold mt-2 leading-tight">{idea.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{idea.description}</p>
              <p className="text-sm text-slate-500 mt-3">📍 Jakarta Selatan • Diperbarui 2 hari lalu</p>
              <p className="text-xs bg-green-50 text-green-700 inline-block px-2 py-1 rounded-md mt-2 font-bold">✓ Terverifikasi</p>
              <button onClick={onJoin} className="block mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold text-sm">Join Usaha Ini →</button>
            </div>
          </div>
          <div className="border rounded-2xl overflow-hidden mt-5 text-sm">
            {[["Teknik Pendapatan", (idea as any).teknik || "-"], ["Modal", (idea as any).modal || "-"], ["Tools", (idea as any).tools || "-"], ["Skill yang Dibutuhkan", (idea as any).skill || "-"]].map(([a, b]) => (
              <div key={a} className="flex border-b last:border-0"><div className="w-[42%] bg-[#f4f6f0] p-3 font-bold">{a}</div><div className="p-3 font-medium">{b}</div></div>
            ))}
          </div>
          <div className="bg-[#e9f5e6] rounded-2xl p-4 mt-4">
            <div className="flex justify-between items-center"><p className="font-bold text-green-800">📅 RENCANA KOPDAR</p><div className="flex bg-white rounded-full p-1 text-xs font-bold"><span className={`px-4 py-1.5 rounded-full ${(idea as any).kopdar_type === "Online" ? "bg-green-700 text-white" : ""}`}>Online</span><span className={`px-4 py-1.5 rounded-full ${(idea as any).kopdar_type !== "Online" ? "bg-green-700 text-white" : ""}`}>Offline</span></div></div>
            <div className="mt-3 space-y-3 text-sm border-t border-green-200 pt-3">
              <div className="flex gap-3"><span className="w-20 text-slate-600">Tanggal</span><b>{(idea as any).kopdar_date || "Belum ditentukan"}</b></div>
              <div className="flex gap-3"><span className="w-20 text-slate-600">Lokasi</span><div><b>{(idea as any).kopdar_type === "Online" ? ((idea as any).kopdar_link || "Link Zoom menyusul") : ((idea as any).kopdar_loc || "Lokasi menyusul")}</b></div></div>
            </div>
            <button onClick={() => showToast("Kamu terdaftar Ikut Kopdar!")} className="ml-auto block bg-green-700 text-white px-5 py-2.5 rounded-full font-bold text-sm mt-3">Ikut Kopdar →</button>
          </div>
          <h3 className="font-bold text-lg mt-6">Komentar Diskusi <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{list.length}</span></h3>
          <div className="space-y-4 mt-4">
            {list.map((c, i) => (
              <div key={i} className="flex gap-3"><span className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center font-bold text-xs shrink-0">{initials(c.user_name)}</span><div className="flex-1"><p className="font-bold text-sm flex items-center gap-2 flex-wrap">{c.user_name} {(c.roles || []).map((r: string) => (<span key={r} className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${ROLE_COLOR[r]}`}>{r}</span>))} <span className="ml-auto font-normal text-xs text-slate-400">{c.time || ""}</span></p><p className="text-sm text-slate-700 mt-1">{c.content}</p></div></div>
            ))}
          </div>
          <div className="sticky bottom-0 bg-white pt-4 pb-2 mt-4 border-t">
            <div className="flex flex-wrap gap-2 mb-2"><span className="text-xs font-bold py-1">Pilih peran Anda:</span>{ALL_ROLES.map(r => (<label key={r} className="flex items-center gap-1 text-xs bg-gray-50 border px-2 py-1 rounded-full cursor-pointer"><input type="checkbox" checked={myRoles.includes(r)} onChange={() => toggleRole(r)} className="accent-green-600" />{r}</label>))}<label className="flex items-center gap-1 text-xs bg-gray-50 border px-2 py-1 rounded-full cursor-pointer"><input type="checkbox" checked={myRoles.length === 0} onChange={() => setMyRoles([])} />Nihil</label></div>
            <div className="flex gap-2"><span className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold shrink-0">{initials(user?.email?.split('@')[0] || "AR")}</span><input value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Tulis komentar..." className="flex-1 border rounded-full px-4 text-sm outline-none" /><button onClick={sendComment} className="bg-green-600 text-white w-10 h-10 rounded-full shrink-0">➤</button></div>
          </div>
        </div>
      </div>
    </div>
  )
}