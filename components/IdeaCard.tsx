"use client"

export default function IdeaCard({ idea, liked, saved, onToggleLike, onToggleSave, onOpen, onJoin, onComment, onShare }: any) {
  async function handleShare(e: any) {
    e.stopPropagation()
    const url = `${window.location.origin}/?idea=${idea.id}`
    try {
      if (navigator.share) await navigator.share({ title: idea.title, text: idea.description, url })
      else { await navigator.clipboard.writeText(url); alert("Link disalin!") }
      if (onShare) onShare(idea.id)
    } catch {}
  }

  return (
    <div onClick={onOpen} className="bg-white rounded-[24px] overflow-hidden cursor-pointer shadow-sm border">
      <div className="relative">
        <img src={idea.image_url || "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800"} className="w-full h-[280px] object-cover" />
        <span className="absolute top-3 left-3 bg-[#fdf6e3] px-3 py-1 rounded-full text-xs font-bold">{idea.category}</span>
        <button onClick={(e) => { e.stopPropagation(); onToggleLike(e, idea.id) }} className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-lg ${liked ? "bg-red-500 text-white" : "bg-white"}`}>♥</button>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg">{idea.title}</h3>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{idea.description}</p>
        <p className="text-gray-400 text-sm mt-3">{idea.joins_count || 0} sudah join</p>
        <div className="flex items-center gap-5 mt-4">
          <button onClick={(e) => { e.stopPropagation(); onToggleLike(e, idea.id) }} className={`flex items-center gap-1 text-[20px] ${liked ? "text-red-500" : "text-gray-700"}`}>♥ <span className="text-sm font-bold">{idea.likes_count || 0}</span></button>
          <button onClick={(e) => { e.stopPropagation(); onComment() }} className="flex items-center gap-1 text-[20px] text-gray-700">💬 <span className="text-sm font-bold">{idea.comments_count || 0}</span></button>
          <button onClick={handleShare} className="flex items-center gap-1 text-[20px] text-gray-700">↗️ <span className="text-sm font-bold">{idea.shares_count || 0}</span></button>
          <button onClick={(e) => { e.stopPropagation(); onToggleSave(e, idea.id) }} className={`ml-auto text-[22px] ${saved ? "text-black" : "text-gray-400"}`}>{saved ? "🔖" : "📑"}</button>
        </div>
        <div className="flex gap-2 mt-4">
          <button onClick={(e) => { e.stopPropagation(); onJoin(e, idea.id) }} className="flex-1 bg-sky-600 text-white rounded-full py-2 font-bold text-sm">Join → ({idea.joins_count || 0})</button>
        </div>
      </div>
    </div>
  )
}