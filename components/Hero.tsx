"use client";

export default function Hero({ onStart, onExplore }: { onStart: () => void, onExplore: () => void }) {
  return (
    <div id="beranda" className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 pt-10 md:pt-12 grid lg:grid-cols-[1.05fr_1.35fr] gap-8 lg:gap-12 items-center">
      {/* KIRI */}
      <div>
        <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3.5 py-1.5 rounded-full">
          ✨ Platform Kolaborasi Wirausaha Indonesia
        </span>
        <h1 className="text-[42px] md:text-[52px] font-black leading-[1.05] mt-5 tracking-tight text-slate-900">
          Cari Ide Usaha,<br />
          Temukan Partner,<br />
          dan <span className="text-blue-600">Bangun Bisnis</span><br />
          <span className="text-green-600 underline decoration-green-300 decoration-[6px] underline-offset-8">Bareng</span>
        </h1>
        <p className="text-slate-500 mt-5 text-[15px] leading-relaxed max-w-md">
          Tempat terbaik untuk mewujudkan ide, bertemu partner yang tepat, dan mengembangkan usaha bersama komunitas wirausaha Indonesia.
        </p>
        <div className="flex gap-3 mt-6">
          <button onClick={onStart} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-full font-bold text-sm shadow-lg shadow-blue-200 flex items-center gap-2">
            📍 Cari Ide Usaha →
          </button>
          <button onClick={onExplore} className="border border-gray-200 bg-white px-5 py-3 rounded-full font-bold text-sm flex items-center gap-2">
            Kembangkan Usaha ↗
          </button>
        </div>

        {/* BUKTI SOSIAL */}
        <div className="flex items-center gap-2 mt-7">
          <div className="flex -space-x-2">
            <span className="w-8 h-8 rounded-full bg-blue-400 border-2 border-white flex items-center justify-center text-[10px]">👨</span>
            <span className="w-8 h-8 rounded-full bg-green-400 border-2 border-white flex items-center justify-center text-[10px]">👩</span>
            <span className="w-8 h-8 rounded-full bg-yellow-400 border-2 border-white flex items-center justify-center text-[10px]">🧑</span>
            <span className="w-8 h-8 rounded-full bg-pink-400 border-2 border-white flex items-center justify-center text-[10px]">👱‍♀️</span>
          </div>
          <span className="text-xs text-gray-500"><span className="text-orange-400">★★★★★</span> Dipercaya <b className="text-slate-800">12.000+</b> wirausahawan & kreator</span>
        </div>
        <div className="flex gap-4 mt-5 pt-5 border-t text-[11px] font-bold text-slate-600">
          <span>🛡️ Aman & Terverifikasi</span>
          <span>👥 Komunitas Aktif</span>
          <span>📊 Dukungan Pertumbuhan</span>
        </div>
      </div>

      {/* KANAN - 3 KARTU TINGGI */}
      <div className="grid grid-cols-3 gap-4 items-stretch">
        {/* 1 - PUTIH */}
        <div onClick={onStart} className="bg-white border border-blue-100 rounded-[24px] p-5 flex flex-col text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition cursor-pointer min-h-[420px]">
          <div className="w-20 h-20 mx-auto mt-2 bg-blue-50 rounded-[20px] flex items-center justify-center text-[44px] shadow-inner">💡</div>
          <h3 className="font-bold text-[17px] leading-snug mt-8">Buat Ide Usaha</h3>
          <p className="text-[13px] text-gray-500 mt-3 leading-relaxed flex-1">Punya ide? Posting, cari tim, kumpul modal bareng.</p>
          <button className="w-full bg-blue-600 text-white text-sm font-bold py-3 rounded-full">+ Buat Ide</button>
        </div>

        {/* 2 - HIJAU, LEBIH TINGGI */}
        <div onClick={onExplore} className="relative bg-gradient-to-b from-green-500 to-green-600 rounded-[24px] p-5 flex flex-col text-center shadow-xl hover:shadow-2xl hover:-translate-y-1 transition cursor-pointer min-h-[460px] -mt-4 text-white">
          <span className="absolute top-3 right-3 bg-white text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-full shadow">🔥 Paling Populer</span>
          <div className="w-20 h-20 mx-auto mt-8 bg-white/20 backdrop-blur rounded-[20px] flex items-center justify-center text-[40px] border border-white/30">🤝</div>
          <h3 className="font-bold text-[18px] leading-snug mt-8">Kembangkan<br />Usaha Bareng</h3>
          <p className="text-[13px] text-green-50 mt-3 leading-relaxed flex-1">Udah jalan? Cari partner, investor & tim buat naik level.</p>
          <button className="w-full bg-white text-green-700 text-sm font-bold py-3 rounded-full">Cari Partner →</button>
        </div>

        {/* 3 - PUTIH */}
        <div onClick={() => alert('Form Freelancer coming soon!')} className="bg-white border border-gray-100 rounded-[24px] p-5 flex flex-col text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition cursor-pointer min-h-[420px]">
          <div className="w-20 h-20 mx-auto mt-2 bg-slate-900 rounded-[20px] flex items-center justify-center text-[36px] text-white">💻</div>
          <h3 className="font-bold text-[17px] leading-snug mt-8">Saya Freelancer</h3>
          <p className="text-[13px] text-gray-500 mt-3 leading-relaxed flex-1">Punya skill desain, coding, marketing? Tawarin jasa lu.</p>
          <button className="w-full bg-black text-white text-sm font-bold py-3 rounded-full">Jadi Freelancer →</button>
        </div>
      </div>
    </div>
  );
}