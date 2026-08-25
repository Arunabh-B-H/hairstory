import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Compass, ExternalLink } from 'lucide-react'

export default function AnimatedMapPreview({ branchData, height = "h-36", compact = false }) {
  if (!branchData) return null

  return (
    <a
      href={branchData.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block w-full ${height} rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-lg cursor-pointer transition-all duration-500 hover:border-[#D4AF37] hover:shadow-2xl hover:shadow-[#D4AF37]/20`}
    >
      {/* Dark Map Vector Styling Background */}
      <div 
        className="absolute inset-0 bg-[#12141C] transition-transform duration-700 group-hover:scale-110"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.08) 0%, transparent 60%),
            linear-gradient(rgba(212, 175, 55, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 20px 20px, 20px 20px'
        }}
      >
        {/* Animated Map Road Lines Simulation */}
        <svg className="absolute inset-0 w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <path d="M -50 100 Q 150 40 350 120 T 600 80" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M 120 -20 Q 180 100 220 250" fill="none" stroke="#e8b4b8" strokeWidth="1.5" />
          <path d="M -20 180 L 450 60" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.3" />
        </svg>
      </div>

      {/* Pulsing Radar Ring Effects */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/10"
        />
        <motion.div
          animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0.2, 0.8] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="w-10 h-10 rounded-full border border-[#e8b4b8]/70"
        />
      </div>

      {/* Center Animated Map Pin Marker */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          {/* Location Badge Tag */}
          <span className="bg-[#0B0B0E]/90 text-[#D4AF37] border border-[#D4AF37]/50 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-lg mb-1 backdrop-blur-md flex items-center gap-1">
            <Compass className="w-3 h-3 text-[#D4AF37] animate-spin" style={{ animationDuration: '10s' }} />
            {branchData.shortName} GPS
          </span>

          {/* Bouncing Gold Pin */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#aa820a] text-black flex items-center justify-center shadow-lg shadow-[#D4AF37]/40 ring-4 ring-[#0B0B0E]">
            <MapPin className="w-4 h-4 fill-black text-black" />
          </div>
        </motion.div>
      </div>

      {/* Top Banner Tag */}
      <div className="absolute top-2 left-2 z-10">
        <span className="bg-[#0B0B0E]/85 backdrop-blur-md text-[#e8b4b8] text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-white/10 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Live Map
        </span>
      </div>

      {/* Bottom Clean Info Bar without button */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0B0B0E] via-[#0B0B0E]/80 to-transparent p-3 flex items-center justify-between z-10">
        <div className="text-left">
          <span className="text-[11px] font-bold text-white group-hover:text-[#D4AF37] transition-colors block leading-tight flex items-center gap-1">
            {branchData.name}
            <ExternalLink className="w-3 h-3 text-[#D4AF37] opacity-75 group-hover:opacity-100" />
          </span>
          <span className="text-[10px] text-slate-400 truncate block max-w-[220px]">
            {branchData.address}
          </span>
        </div>
      </div>
    </a>
  )
}
