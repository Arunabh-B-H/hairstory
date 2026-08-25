import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, MapPin, Phone, Calendar, ShieldCheck, Sparkles, Navigation } from 'lucide-react'
import Hero3DCanvas from './Hero3DCanvas'
import { BRANCH_DATA } from '../data/branches'

const InstagramIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
)

export default function Hero({ onOpenBooking, selectedBranch, setSelectedBranch }) {
  const activeBranchData = BRANCH_DATA[selectedBranch] || BRANCH_DATA['kadapakkada']
  const instagramUrl = 'https://www.instagram.com/hairstory_beauty_spa_salon_/?hl=en'
  const whatsappUrl = 'https://wa.me/917012903683?text=Hello%20Hair%20Story%20Beauty%20Spa%20%26%20Salon,%20I%20would%20like%20to%20connect!'

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#0B0B0E]">
      {/* Ambient Lighting background spots */}
      <div className="ambient-glow-1 top-10 -left-20"></div>
      <div className="ambient-glow-2 bottom-10 -right-20"></div>
      
      {/* Subtle Grid overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(212, 175, 55, 0.3) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & Tailored Active Shop Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Top Single Rating & Studio Badge */}
            <div className="inline-flex items-center gap-2 bg-[#16161D]/90 border border-[#D4AF37]/30 rounded-full px-4 py-2 mb-6 w-max shadow-lg backdrop-blur-md">
              <span className="flex items-center text-[#D4AF37]">
                <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              </span>
              <span className="text-xs font-semibold text-slate-200">
                Kollam Premier Studio
              </span>
              <span className="h-3 w-[1px] bg-slate-700 mx-1"></span>
              <span className="text-xs font-bold text-[#D4AF37]">
                {activeBranchData.name} ({activeBranchData.rating}★)
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
              Crafting Your <br />
              <span className="text-gold-gradient italic font-normal">Signature Beauty</span> <br />
              <span className="text-[#e8b4b8]">Story.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light mb-6 leading-relaxed">
              Welcome to <strong className="text-white font-medium">Hair Story Beauty Spa & Salon</strong> — Kollam's premier luxury makeover studio. Precision haircuts, radiant bridal transformations, custom spa treatments, and razor-sharp beard grooming.
            </p>

            {/* Active Shop Spotlight Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranchData.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-5 rounded-2xl border-l-4 border-l-[#D4AF37] mb-8 relative group gold-glow"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <h3 className="font-serif font-bold text-white text-lg">
                      {activeBranchData.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 bg-[#0B0B0E] px-3 py-1 rounded-full border border-[#D4AF37]/30">
                    <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    <span className="font-bold text-[#D4AF37] text-sm">{activeBranchData.rating}</span>
                    <span className="text-[11px] text-slate-400 font-medium">({activeBranchData.reviewsCount} Reviews)</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 mb-3 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  {activeBranchData.address}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-3 border-t border-white/10">
                  <div className="flex items-center gap-4 text-slate-300">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#e8b4b8]" />
                      <a href={activeBranchData.phoneHref} className="text-[#D4AF37] font-bold hover:underline">
                        {activeBranchData.phoneFormatted}
                      </a>
                    </span>
                  </div>

                  <a
                    href={activeBranchData.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-[#e8b4b8] hover:text-white flex items-center gap-1"
                  >
                    <Navigation className="w-3 h-3 text-[#D4AF37]" />
                    Google Directions →
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Action CTAs & Direct Social Connect Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenBooking(activeBranchData.id)}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#f3e5ab] to-[#aa820a] text-black font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#D4AF37]/25 hover:shadow-[#D4AF37]/40 hover:scale-105 transition-all duration-300 flex items-center gap-3"
              >
                <Calendar className="w-5 h-5" />
                Book at {activeBranchData.shortName}
              </button>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram Page"
                className="p-4 rounded-full glass-panel hover:border-pink-500 text-pink-400 hover:scale-110 transition-all shadow-md flex items-center justify-center"
              >
                <InstagramIcon />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp (7012903683)"
                className="p-4 rounded-full glass-panel hover:border-emerald-500 text-emerald-400 hover:scale-110 transition-all shadow-md flex items-center justify-center"
              >
                <WhatsAppIcon />
              </a>
            </div>

            {/* Trust highlights */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Certified Master Stylists</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#e8b4b8]" />
                <span>Organic Skincare & Hair SPA</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Interactive Canvas & Hero Showcase Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-[#D4AF37]/30 shadow-2xl p-2">
              {/* Image Overlay */}
              <div className="relative h-[320px] sm:h-[420px] rounded-2xl overflow-hidden">
                <img
                  src="/images/hero_salon_bg.jpg"
                  alt="Hair Story Salon Luxury Interior"
                  className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.1] hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E] via-transparent to-transparent"></div>
                
                {/* 3D Floating Interactive Element overlay */}
                <div className="absolute inset-0 pointer-events-auto">
                  <Hero3DCanvas />
                </div>

                {/* Dynamic Floating Badge on Image matching selected branch */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#0B0B0E]/90 backdrop-blur-md p-4 rounded-xl border border-[#D4AF37]/40 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-[#e8b4b8] uppercase tracking-widest block font-bold">
                      Active Studio Focus
                    </span>
                    <span className="font-serif text-base sm:text-lg font-bold text-white">
                      {activeBranchData.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#D4AF37] font-extrabold block">
                      {activeBranchData.rating} ★ Rating
                    </span>
                    <span className="text-[11px] text-slate-300 italic max-w-[160px] truncate block">
                      {activeBranchData.highlightQuote}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
