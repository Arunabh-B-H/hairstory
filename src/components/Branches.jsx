import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Star, Clock, Navigation, ExternalLink, Calendar, CheckCircle2, Info, Scissors } from 'lucide-react'
import { BRANCH_DATA } from '../data/branches'
import AnimatedMapPreview from './AnimatedMapPreview'

export default function Branches({ onOpenBooking, selectedBranch, setSelectedBranch }) {
  const activeBranch = BRANCH_DATA[selectedBranch] || BRANCH_DATA['kadapakkada']

  return (
    <section id="branches" className="py-20 bg-[#0B0B0E] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-1 top-1/3 left-10"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-2">
            Selected Studio Overview
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Shop Details for <span className="text-gold-gradient">{activeBranch.shortName}</span>
          </h2>
          <p className="text-slate-400 text-sm font-light">
            Select a studio below to inspect location details, contact numbers, ratings, and live map directions.
          </p>
        </div>

        {/* Clean Studio Tab Switcher */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <button
            onClick={() => setSelectedBranch('kadapakkada')}
            className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 border ${
              selectedBranch === 'kadapakkada'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black border-transparent shadow-xl shadow-[#D4AF37]/20 scale-105'
                : 'bg-[#16161D] text-slate-300 border-white/10 hover:border-[#D4AF37]/40 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            Kadapakkada Studio
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
              selectedBranch === 'kadapakkada' ? 'bg-black/25 text-black' : 'bg-[#D4AF37]/20 text-[#D4AF37]'
            }`}>
              4.5 ★ (136)
            </span>
          </button>

          <button
            onClick={() => setSelectedBranch('pallimukku')}
            className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 border ${
              selectedBranch === 'pallimukku'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black border-transparent shadow-xl shadow-[#D4AF37]/20 scale-105'
                : 'bg-[#16161D] text-slate-300 border-white/10 hover:border-[#D4AF37]/40 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            Pallimukku Studio
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
              selectedBranch === 'pallimukku' ? 'bg-black/25 text-black' : 'bg-[#e8b4b8]/20 text-[#e8b4b8]'
            }`}>
              5.0 ★ (67)
            </span>
          </button>
        </div>

        {/* Single Detailed Selected Shop Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBranch.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 relative border border-[#D4AF37]/40 gold-glow bg-[#16161D]/90"
          >
            {/* Header info */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-8 pb-6 border-b border-white/10">
              <div>
                <span className="inline-block px-3.5 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-extrabold rounded-full mb-2">
                  {activeBranch.badge}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-1">
                  Hair Story - {activeBranch.name}
                </h3>
                <p className="text-sm text-[#e8b4b8] font-medium">{activeBranch.tagline}</p>
              </div>

              {/* Rating Badge */}
              <div className="bg-[#0B0B0E] p-4 rounded-2xl border border-[#D4AF37]/40 text-center min-w-[110px] shadow-lg">
                <div className="flex items-center justify-center gap-1 text-[#D4AF37] text-2xl font-black">
                  <span>{activeBranch.rating}</span>
                  <Star className="w-6 h-6 fill-[#D4AF37] text-[#D4AF37]" />
                </div>
                <span className="text-xs text-slate-400 block font-medium mt-1">
                  {activeBranch.reviewsCount} Google Reviews
                </span>
              </div>
            </div>

            {/* Grid of Shop Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-sm">
              
              {/* Left Details */}
              <div className="space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-slate-200">
                    <div className="p-2.5 rounded-xl bg-[#0B0B0E] border border-[#D4AF37]/30 text-[#D4AF37] shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block font-bold text-white mb-0.5">Address:</span>
                      <span className="text-slate-300 font-light leading-relaxed">{activeBranch.address}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-slate-200">
                    <div className="p-2.5 rounded-xl bg-[#0B0B0E] border border-[#e8b4b8]/30 text-[#e8b4b8] shrink-0 mt-0.5">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block font-bold text-white mb-0.5">Direct Call Studio:</span>
                      <a
                        href={activeBranch.phoneHref}
                        className="text-lg font-bold text-[#D4AF37] hover:underline block"
                      >
                        {activeBranch.phoneFormatted}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-slate-200">
                    <div className="p-2.5 rounded-xl bg-[#0B0B0E] border border-emerald-500/30 text-emerald-400 shrink-0 mt-0.5">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block font-bold text-white mb-0.5">Operating Schedule:</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2.5 py-1 rounded bg-red-900/40 text-red-300 border border-red-800/40 font-bold">
                          {activeBranch.hours}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400 italic block mt-1 flex items-center gap-1">
                        <Info className="w-3 h-3 text-[#D4AF37]" />
                        {activeBranch.hoursNote}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Animated Interactive Google Map Preview Widget */}
                <div className="pt-2">
                  <AnimatedMapPreview branchData={activeBranch} height="h-40" />
                </div>
              </div>

              {/* Right Details: Available Services at this Shop */}
              <div className="bg-[#0B0B0E]/80 p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold mb-4 flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-[#D4AF37]" />
                    Key Services Offered at {activeBranch.shortName}:
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                    {activeBranch.services.map((svc, i) => (
                      <div
                        key={i}
                        className="text-xs px-3 py-2 rounded-xl bg-[#16161D] border border-white/10 text-slate-200 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>{svc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlight Quote */}
                <div className="pt-4 border-t border-white/10 text-xs italic text-slate-300 bg-white/5 p-3.5 rounded-xl">
                  <span className="text-[#D4AF37] font-bold not-italic block mb-1">Google Review Highlight:</span>
                  {activeBranch.highlightQuote}
                </div>
              </div>

            </div>

            {/* Action Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <a
                href={activeBranch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-[#0B0B0E] hover:bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Navigation className="w-4.5 h-4.5 text-[#D4AF37]" />
                Open in Google Maps
              </a>

              <a
                href={activeBranch.phoneHref}
                className="px-5 py-3.5 rounded-xl bg-[#0B0B0E] hover:bg-[#e8b4b8]/20 border border-[#e8b4b8]/40 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4.5 h-4.5 text-[#e8b4b8]" />
                Call Studio ({activeBranch.phoneFormatted})
              </a>

              <button
                onClick={() => onOpenBooking(activeBranch.id)}
                className="px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black text-xs font-extrabold flex items-center justify-center gap-2 hover:scale-103 transition-all shadow-lg"
              >
                <Calendar className="w-4.5 h-4.5" />
                Book at {activeBranch.shortName}
              </button>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}
