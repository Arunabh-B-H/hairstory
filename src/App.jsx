import React, { useState, useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Branches from './components/Branches'
import Founders from './components/Founders'
import Services from './components/Services'
import Team from './components/Team'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import BookingModal from './components/BookingModal'
import Footer from './components/Footer'

export default function App() {
  const [selectedBranch, setSelectedBranch] = useState('kadapakkada')
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [initialBookingService, setInitialBookingService] = useState('')

  // Initialize Lenis Inertial Smooth Scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.5,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  const handleOpenBooking = (branch, service = '') => {
    if (branch) setSelectedBranch(branch)
    setInitialBookingService(service)
    setIsBookingOpen(true)
  }

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-slate-100 font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* Floating Navigation Header */}
      <Navbar
        onOpenBooking={(b) => handleOpenBooking(b)}
        selectedBranch={selectedBranch}
        setSelectedBranch={setSelectedBranch}
      />

      <main>
        {/* Hero Section dynamically highlights active branch */}
        <Hero
          onOpenBooking={(b) => handleOpenBooking(b)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        {/* Selected Shop Overview Section - Single Card Focus */}
        <Branches
          onOpenBooking={(b) => handleOpenBooking(b)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        {/* 1. Founders Section - Before Services */}
        <Founders />

        {/* 2. Services & Bespoke Pricing */}
        <Services
          onOpenBooking={(b, s) => handleOpenBooking(b, s)}
        />

        {/* 3. Creative Team Section - After Services */}
        <Team
          onOpenBooking={(b, s) => handleOpenBooking(b, s)}
        />

        {/* 4. Studio Gallery Showcase */}
        <Gallery />

        {/* 5. Google Reviews - Placed at last before Footer */}
        <Reviews
          selectedBranch={selectedBranch}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={(b) => handleOpenBooking(b)}
        selectedBranch={selectedBranch}
      />

      {/* Interactive Appointment Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialBranch={selectedBranch}
        initialService={initialBookingService}
      />
    </div>
  )
}
