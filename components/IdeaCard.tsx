"use client"
import type { Idea } from "../types/idea"
import { IMAGES, CAT_COLOR } from "../data/ideas"

export default function IdeaCard({ idea, liked, onToggleLike, onOpen, onJoin }: {
  idea: Idea
  liked: boolean
  onToggleLike: (e: any) => void
  onOpen: () => void
  onJoin: (e: any) => void
}) {
  return (
    <div onClick={onOpen} className="bg-white rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer">
      <div className="relative">
        <img src={IMAGES[idea.title] || "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"} className="h-48 w-full object-cover" />
        <span className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full ${CAT_COLOR[idea.category] || CAT_COLOR.Lainnya}`}>{idea.category}</span>
        <button onClick={onToggleLike} className={`absolute top-3 right-3 w-9 h-9 rounded-full shadow flex items-center justify-center text-lg ${liked ? "bg-red-500 text-white" : "bg-white"}`}>{liked ? "♥" : "♡"}</button>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-[17px] leading-snug">{idea.title}</h3>
        <p className="text-[13px] text-slate-500 mt-2 leading-relaxed min-h-[72px]">{idea.description}</p>
        <div className="flex items-center gap-1 text-xs text-slate-400">{idea.joins_count} sudah join</div>
        <div className="flex gap-2 mt-4">
          <button onClick={onToggleLike} className={`flex-1 border py-2.5 rounded-full text-sm font-semibold ${liked ? "bg-red-50 border-red-200 text-red-600" : ""}`}>{liked ? "♥" : "♡"} {idea.likes_count}</button>
          <button onClick={onJoin} className="flex-1 bg-blue-600 text-white py-2.5 rounded-full text-sm font-bold">Join → ({idea.joins_count})</button>
        </div>
      </div>
    </div>
  )
}