import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, Menu, X } from 'lucide-react'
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

export default function Navbar({ onOpenBooking, selectedBranch, setSelectedBranch }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const instagramUrl = 'https://www.instagram.com/hairstory_beauty_spa_salon_/?hl=en'
  const whatsappUrl = 'https://wa.me/917012903683?text=Hello%20Hair%20Story%20Beauty%20Spa%20%26%20Salon,%20I%20would%20like%20to%20connect!'

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleBranchSwitch = (branchId) => {
    setSelectedBranch(branchId)
    const branchName = BRANCH_DATA[branchId].name
    setToastMessage(`Switched active shop to ${branchName}`)
    setTimeout(() => setToastMessage(''), 3000)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#0B0B0E]/95 backdrop-blur-md py-3 border-b border-[#D4AF37]/20 shadow-2xl'
          : 'bg-gradient-to-b from-[#0B0B0E]/95 via-[#0B0B0E]/50 to-transparent py-4'
      }`}
    >
      {/* Branch Switch Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black text-xs font-bold px-4 py-1.5 rounded-full shadow-lg border border-white/20 flex items-center gap-1.5 pointer-events-none"
          >
            <MapPin className="w-3.5 h-3.5" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo with Official Crest Emblem */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-full border border-[#D4AF37]/50 overflow-hidden shadow-lg shadow-[#D4AF37]/20 p-0.5 bg-[#0B0B0E] group-hover:scale-105 transition-transform duration-300">
              <img src="/images/hair_story_logo.jpg" alt="Hair Story Logo Emblem" className="w-full h-full object-cover rounded-full filter brightness-110" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-gold-gradient block">
                HAIR STORY
              </span>
              <span className="block text-[10px] tracking-[0.25em] text-[#e8b4b8] uppercase font-semibold">
                Beauty Spa & Salon
              </span>
            </div>
          </a>

          {/* Dual Branch Switcher Pill Header */}
          <div className="flex items-center bg-[#16161D]/90 border border-[#D4AF37]/40 rounded-full p-1 shadow-inner relative">
            <button
              onClick={() => handleBranchSwitch('kadapakkada')}
              className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                selectedBranch === 'kadapakkada'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black shadow-md scale-102'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <MapPin className={`w-3.5 h-3.5 ${selectedBranch === 'kadapakkada' ? 'text-black' : 'text-[#D4AF37]'}`} />
              Kadapakkada
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                selectedBranch === 'kadapakkada' ? 'bg-black/30 text-black' : 'bg-[#D4AF37]/20 text-[#D4AF37]'
              }`}>
                4.5 ★
              </span>
            </button>

            <button
              onClick={() => handleBranchSwitch('pallimukku')}
              className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                selectedBranch === 'pallimukku'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black shadow-md scale-102'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <MapPin className={`w-3.5 h-3.5 ${selectedBranch === 'pallimukku' ? 'text-black' : 'text-[#e8b4b8]'}`} />
              Pallimukku
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                selectedBranch === 'pallimukku' ? 'bg-black/30 text-black' : 'bg-[#e8b4b8]/20 text-[#e8b4b8]'
              }`}>
                5.0 ★
              </span>
            </button>
          </div>

          {/* Desktop Navigation Links matching exact page flow */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a href="#founder" className="text-slate-300 hover:text-[#D4AF37] transition-colors">
              Founder
            </a>
            <a href="#services" className="text-slate-300 hover:text-[#D4AF37] transition-colors">
              Services
            </a>
            <a href="#team" className="text-slate-300 hover:text-[#D4AF37] transition-colors">
              Team
            </a>
            <a href="#gallery" className="text-slate-300 hover:text-[#D4AF37] transition-colors">
              Gallery
            </a>
            <a href="#reviews" className="text-slate-300 hover:text-[#D4AF37] transition-colors">
              Reviews
            </a>
          </nav>

          {/* Direct Social Icon Redirect Buttons & Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Direct Instagram Redirect Button */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Visit Hair Story on Instagram"
              className="p-2.5 rounded-full bg-pink-500/10 hover:bg-pink-500/25 border border-pink-500/30 text-pink-400 hover:text-pink-300 transition-all hover:scale-110 shadow-md"
            >
              <InstagramIcon />
            </a>

            {/* Direct WhatsApp Redirect Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Chat on WhatsApp (7012903683)"
              className="p-2.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 hover:text-emerald-300 transition-all hover:scale-110 shadow-md"
            >
              <WhatsAppIcon />
            </a>

            {/* Book Appointment CTA */}
            <button
              onClick={() => onOpenBooking(selectedBranch)}
              className="relative group overflow-hidden rounded-full p-[1px] font-semibold text-xs uppercase tracking-wider focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-[#f3e5ab] to-[#aa820a] group-hover:scale-105 transition-transform duration-300"></span>
              <span className="relative block px-5 py-2.5 rounded-full bg-[#0B0B0E] group-hover:bg-transparent transition-colors duration-300 text-[#D4AF37] group-hover:text-black font-bold flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Book Slot
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400"
            >
              <InstagramIcon />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
            >
              <WhatsAppIcon />
            </a>

            <button
              onClick={() => onOpenBooking(selectedBranch)}
              className="px-3 py-1.5 bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black font-bold text-xs rounded-full flex items-center gap-1"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-[#D4AF37] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0B0B0E]/95 border-b border-[#D4AF37]/30 px-4 py-6"
          >
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase font-bold text-[#D4AF37]">Select Active Shop:</span>
              <div className="flex items-center justify-center gap-2 bg-[#16161D] p-1.5 rounded-full border border-[#D4AF37]/30">
                <button
                  onClick={() => { handleBranchSwitch('kadapakkada'); setMobileMenuOpen(false); }}
                  className={`flex-1 text-center py-2 text-xs font-bold rounded-full ${
                    selectedBranch === 'kadapakkada' ? 'bg-[#D4AF37] text-black' : 'text-slate-300'
                  }`}
                >
                  Kadapakkada (4.5★)
                </button>
                <button
                  onClick={() => { handleBranchSwitch('pallimukku'); setMobileMenuOpen(false); }}
                  className={`flex-1 text-center py-2 text-xs font-bold rounded-full ${
                    selectedBranch === 'pallimukku' ? 'bg-[#D4AF37] text-black' : 'text-slate-300'
                  }`}
                >
                  Pallimukku (5.0★)
                </button>
              </div>

              {/* Direct Social Redirect Section Mobile */}
              <div className="pt-2 border-t border-white/10">
                <span className="text-xs font-bold text-[#e8b4b8] uppercase tracking-wider block mb-2">Direct Social Connect:</span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-300 font-bold text-xs flex items-center justify-center gap-2"
                  >
                    <InstagramIcon />
                    Instagram
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon />
                    WhatsApp
                  </a>
                </div>
              </div>

              <a
                href="#founder"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-200 hover:text-[#D4AF37] font-medium py-2 border-b border-white/5"
              >
                Founder Story
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-200 hover:text-[#D4AF37] font-medium py-2 border-b border-white/5"
              >
                Services & Menu
              </a>
              <a
                href="#team"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-200 hover:text-[#D4AF37] font-medium py-2 border-b border-white/5"
              >
                Artisan Team
              </a>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-200 hover:text-[#D4AF37] font-medium py-2 border-b border-white/5"
              >
                Studio Gallery
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-200 hover:text-[#D4AF37] font-medium py-2"
              >
                Google Reviews
              </a>

              <button
                onClick={() => { setMobileMenuOpen(false); onOpenBooking(selectedBranch); }}
                className="w-full mt-2 py-3 bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black font-bold text-sm rounded-full flex items-center justify-center gap-2 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                Book at {BRANCH_DATA[selectedBranch].shortName}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
