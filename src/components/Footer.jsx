import React from 'react'
import { MapPin, Phone, Star, Clock } from 'lucide-react'
import { BRANCH_DATA } from '../data/branches'
import AnimatedMapPreview from './AnimatedMapPreview'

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

export default function Footer({ onOpenBooking, selectedBranch }) {
  const activeBranch = BRANCH_DATA[selectedBranch] || BRANCH_DATA['kadapakkada']
  const instagramUrl = 'https://www.instagram.com/hairstory_beauty_spa_salon_/?hl=en'
  const whatsappUrl = 'https://wa.me/917012903683?text=Hello%20Hair%20Story%20Beauty%20Spa%20%26%20Salon,%20I%20would%20like%20to%20connect!'

  return (
    <footer className="bg-[#070709] border-t border-[#D4AF37]/20 pt-16 pb-12 text-slate-400 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          
          {/* Col 1: Brand Info & Social Connect */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full border border-[#D4AF37]/50 overflow-hidden shadow-lg shadow-[#D4AF37]/20 p-0.5 bg-[#0B0B0E]">
                <img src="/images/hair_story_logo.jpg" alt="Hair Story Logo Emblem" className="w-full h-full object-cover rounded-full filter brightness-110" />
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-wider text-gold-gradient block">
                  HAIR STORY
                </span>
                <span className="text-[10px] tracking-[0.2em] text-[#e8b4b8] uppercase font-semibold">
                  Beauty Spa & Salon
                </span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed mb-4 font-light">
              Kollam’s high-precision makeover studio and luxury beauty lounge across Kadapakkada & Pallimukku.
            </p>

            {/* Connect Us Social Buttons */}
            <div className="space-y-2 mb-4">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
                Connect With Us:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <InstagramIcon />
                  Instagram
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#D4AF37]/15 text-[#D4AF37] font-bold rounded-full text-[11px] flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#D4AF37]" /> 4.5★ & 5.0★ Google Rated
              </span>
            </div>
          </div>

          {/* Col 2: Kadapakkada Studio Card with Animated Map */}
          <div className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
            selectedBranch === 'kadapakkada' ? 'bg-[#16161D] border-[#D4AF37] gold-glow' : 'bg-[#0B0B0E] border-white/10'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-serif text-lg font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  Kadapakkada Studio
                </h4>
                {selectedBranch === 'kadapakkada' && (
                  <span className="text-[9px] bg-[#D4AF37] text-black font-extrabold px-2 py-0.5 rounded-full">
                    ACTIVE
                  </span>
                )}
              </div>
              
              <p className="text-slate-300 mb-2 font-light">
                Prathibha Junction, Kadapakkada, Kollam, Kerala 691008
              </p>
              
              <p className="text-[#D4AF37] font-bold flex items-center gap-1 mb-1">
                <Phone className="w-3.5 h-3.5" />
                <a href="tel:07012903683" className="hover:underline">070129 03683</a>
              </p>
              
              <p className="text-slate-400 text-[11px] mb-3">
                ★ 4.5 Rating (136 Google Reviews)
              </p>
            </div>

            {/* Animated Mini Map Widget */}
            <div className="mt-2">
              <AnimatedMapPreview branchData={BRANCH_DATA.kadapakkada} height="h-28" compact />
            </div>
          </div>

          {/* Col 3: Pallimukku Studio Card with Animated Map */}
          <div className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
            selectedBranch === 'pallimukku' ? 'bg-[#16161D] border-[#e8b4b8] gold-glow' : 'bg-[#0B0B0E] border-white/10'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-serif text-lg font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#e8b4b8]" />
                  Pallimukku Studio
                </h4>
                {selectedBranch === 'pallimukku' && (
                  <span className="text-[9px] bg-[#e8b4b8] text-black font-extrabold px-2 py-0.5 rounded-full">
                    ACTIVE
                  </span>
                )}
              </div>
              
              <p className="text-slate-300 mb-2 font-light">
                Pallimukku, Kollam, Kerala 691010
              </p>
              
              <p className="text-[#e8b4b8] font-bold flex items-center gap-1 mb-1">
                <Phone className="w-3.5 h-3.5" />
                <a href="tel:+919745186489" className="hover:underline">+91 97451 86489</a>
              </p>
              
              <p className="text-slate-400 text-[11px] mb-3">
                ★ 5.0 Rating (67 Google Reviews)
              </p>
            </div>

            {/* Animated Mini Map Widget */}
            <div className="mt-2">
              <AnimatedMapPreview branchData={BRANCH_DATA.pallimukku} height="h-28" compact />
            </div>
          </div>

          {/* Col 4: Operating Hours & Quick Action */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold text-white mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              Studio Schedule
            </h4>

            <div className="bg-[#121218] p-4 rounded-xl border border-white/10 space-y-2">
              <div className="flex justify-between text-slate-200 font-semibold">
                <span>Monday - Sunday:</span>
                <span className="text-[#D4AF37]">9:00 AM - 9:00 PM</span>
              </div>
              <p className="text-[11px] text-slate-400 italic">
                * Note: Mawlid and regional holidays might affect standard operating hours.
              </p>
            </div>

            <button
              onClick={() => onOpenBooking(activeBranch.id)}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black font-extrabold uppercase text-xs tracking-wider shadow-md hover:scale-102 transition-transform"
            >
              Book at {activeBranch.shortName} Studio
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Hair Story Beauty Spa & Salon. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-pink-400">Instagram</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400">WhatsApp</a>
            <a href="#services" className="hover:text-[#D4AF37]">Services</a>
            <a href="#reviews" className="hover:text-[#D4AF37]">Reviews</a>
            <a href="#gallery" className="hover:text-[#D4AF37]">Gallery</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
