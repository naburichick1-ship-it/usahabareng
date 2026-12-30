"use client"
export default function Hero({ onStart, onExplore }: { onStart: () => void, onExplore: () => void }) {
  return (
    <div id="beranda" className="max-w-7xl mx-auto px-4 md:px-6 pt-12 md:pt-16 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">✦ Platform Kolaborasi Usaha #1 Indonesia</span>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-[1.1] mt-4">Usaha <span className="text-green-600">Bareng</span>,<br />Modal <span className="text-green-600">Bareng</span>,<br />Untung <span className="text-green-600">Bareng</span></h1>
        <p className="text-slate-600 mt-4">Nggak usah usaha sendirian. Temukan ide usaha, kumpul partner sesuai skill, dan mulai dari modal kecil.</p>
        <div className="flex gap-3 mt-6"><button onClick={onStart} className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold">+ Buat Ide Usaha</button><button onClick={onExplore} className="border px-6 py-3 rounded-full font-bold">Lihat Ide Usaha</button></div>
      </div>
      <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80" className="rounded-3xl h-72 md:h-96 w-full object-cover shadow-xl" />
    </div>
  )
}