"use client"
import { motion } from "framer-motion"
import { Lightbulb, Users, Briefcase, ArrowDown, Sparkles, TrendingUp } from "lucide-react"

export default function Hero({ onStart, onExplore, onPartner, onFreelance, totalIdeas, totalPartner, totalJalan }: {
  onStart: () => void
  onExplore: () => void
  onPartner: () => void
  onFreelance: () => void
  totalIdeas: number
  totalPartner: number
  totalJalan: number
}) {
  return (
    <div className="bg-[#0a2a4d] text-white overflow-hidden relative">
      <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-green-500/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[100px]" />

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 py-12 md:py-16 grid lg:grid-cols-2 gap-10 items-center relative">

        {/* KIRI - MUNCUL DARI BAWAH */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-left"
        >
          <p className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-1.5 rounded-full text-green-400 font-bold text-xs tracking-widest">
            <Sparkles size={14} /> USAHA BARENG
          </p>
          <h1 className="text-4xl md:text-[56px] font-extrabold leading-[1.05] mt-4">
            Bangun Usaha<br />Bareng-Bareng
          </h1>
          <p className="text-white/70 max-w-[520px] mt-4 leading-relaxed">
            Temukan ide usaha, cari partner yang se-frekuensi, dan bangun bisnis bareng dari nol sampai jalan.
          </p>
          <div className="flex gap-3 mt-8 flex-wrap">
            <motion.button whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.05 }} onClick={onStart} className="bg-green-600 hover:bg-green-500 text-white px-6 py-3.5 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-green-600/30">
              <Lightbulb size={18} /> + Buat Ide Usaha
            </motion.button>
            <motion.button whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.05 }} onClick={onExplore} className="bg-white text-black px-6 py-3.5 rounded-full font-bold flex items-center gap-2">
              Jelajahi Ide <ArrowDown size={18} />
            </motion.button>
          </div>
          <div className="flex gap-8 mt-10">
            <div><p className="text-2xl font-extrabold">{totalIdeas}</p><p className="text-white/60 text-sm">Ide Usaha</p></div>
            <div><p className="text-2xl font-extrabold">{totalPartner}</p><p className="text-white/60 text-sm">Partner Gabung</p></div>
            <div><p className="text-2xl font-extrabold">{totalJalan}</p><p className="text-white/60 text-sm">Usaha Jalan</p></div>
          </div>
        </motion.div>

        {/* KANAN - 3 KARTU MUNCUL SATU-SATU */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          <motion.button
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -8 }} whileTap={{ scale: 0.97 }}
            onClick={onStart} className="bg-white rounded-3xl overflow-hidden shadow-xl text-left group"
          >
            <div className="h-[180px] md:h-[240px] overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute bottom-2 left-2 bg-green-600 p-2 rounded-full"><Lightbulb className="text-white" size={20} /></div>
            </div>
            <div className="p-3 bg-white text-black">
              <p className="font-bold text-sm leading-tight">Buat Ide Usaha</p>
              <p className="text-xs text-gray-500 mt-1">Posting ide kamu</p>
            </div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -8 }} whileTap={{ scale: 0.97 }}
            onClick={onPartner} className="bg-white rounded-3xl overflow-hidden shadow-xl text-left mt-6 group"
          >
            <div className="h-[180px] md:h-[240px] overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute bottom-2 left-2 bg-blue-600 p-2 rounded-full"><Users className="text-white" size={20} /></div>
            </div>
            <div className="p-3 bg-white text-black">
              <p className="font-bold text-sm leading-tight">Cari Partner</p>
              <p className="text-xs text-gray-500 mt-1">Temukan tim kamu</p>
            </div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ y: -8 }} whileTap={{ scale: 0.97 }}
            onClick={onFreelance} className="bg-white rounded-3xl overflow-hidden shadow-xl text-left group"
          >
            <div className="h-[180px] md:h-[240px] overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&q=80" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute bottom-2 left-2 bg-orange-500 p-2 rounded-full"><Briefcase className="text-white" size={20} /></div>
            </div>
            <div className="p-3 bg-white text-black">
              <p className="font-bold text-sm leading-tight">My Freelance</p>
              <p className="text-xs text-gray-500 mt-1">Jasa & skill kamu</p>
            </div>
          </motion.button>
        </div>
      </div>

      <div className="bg-white/5 border-t border-white/10 py-3 relative">
        <p className="text-center text-xs text-white/60 flex items-center justify-center gap-2">
          <TrendingUp size={14} className="text-green-400" /> Dipercaya 100+ anak muda Bekasi buat mulai usaha pertama mereka
        </p>
      </div>
    </div>
  )
}