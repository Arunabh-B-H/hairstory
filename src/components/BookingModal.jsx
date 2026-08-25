import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock, MapPin, CheckCircle2, User, Phone, Sparkles, Scissors, ChevronRight, MessageSquare } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function BookingModal({ isOpen, onClose, initialBranch, initialService }) {
  const [step, setStep] = useState(1)
  const [branch, setBranch] = useState(initialBranch || 'kadapakkada')
  const [service, setService] = useState(initialService || 'Signature Haircut & Styling')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [timeSlot, setTimeSlot] = useState('10:30 AM')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    if (initialBranch) setBranch(initialBranch)
    if (initialService) setService(initialService)
  }, [initialBranch, initialService])

  if (!isOpen) return null

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    setIsSuccess(true)

    // Trigger golden celebratory confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#f3e5ab', '#e8b4b8', '#ffffff']
    })
  }

  const selectedBranchName = branch === 'kadapakkada'
    ? 'Kadapakkada Branch (070129 03683)'
    : 'Pallimukku Branch (+91 97451 86489)'

  const whatsappText = `Hello Hair Story, I would like to confirm my appointment booking:\n\n📍 *Branch*: ${selectedBranchName}\n✂️ *Service*: ${service}\n📅 *Date*: ${date}\n⏰ *Time*: ${timeSlot}\n👤 *Name*: ${name}\n📞 *Phone*: ${phone}\n${notes ? `📝 *Notes*: ${notes}` : ''}`
  const whatsappUrl = `https://wa.me/917012903683?text=${encodeURIComponent(whatsappText)}`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-[#121218] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {!isSuccess ? (
          <div>
            {/* Header */}
            <div className="mb-6">
              <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-1">
                Online Reservation
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Book Your Appointment
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Choose your preferred branch, service date, and specialist in Kollam.
              </p>
            </div>

            {/* Progress Stepper */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10 text-xs font-semibold">
              <span className={`flex items-center gap-1 ${step >= 1 ? 'text-[#D4AF37]' : 'text-slate-500'}`}>
                1. Branch
              </span>
              <span className="text-slate-600">→</span>
              <span className={`flex items-center gap-1 ${step >= 2 ? 'text-[#D4AF37]' : 'text-slate-500'}`}>
                2. Service
              </span>
              <span className="text-slate-600">→</span>
              <span className={`flex items-center gap-1 ${step >= 3 ? 'text-[#D4AF37]' : 'text-slate-500'}`}>
                3. Date & Time
              </span>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-6">
              {/* Step 1: Branch Selection */}
              {step === 1 && (
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                    Select Hair Story Branch:
                  </label>

                  <div
                    onClick={() => setBranch('kadapakkada')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      branch === 'kadapakkada'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#D4AF37]" />
                        <h4 className="font-bold text-white text-sm">Kadapakkada Branch</h4>
                        <span className="bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-extrabold px-2 py-0.5 rounded">
                          4.5 ★ (136)
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Prathibha Junction, Kadapakkada, Kollam</p>
                    </div>
                    {branch === 'kadapakkada' && <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />}
                  </div>

                  <div
                    onClick={() => setBranch('pallimukku')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      branch === 'pallimukku'
                        ? 'border-[#e8b4b8] bg-[#e8b4b8]/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#e8b4b8]" />
                        <h4 className="font-bold text-white text-sm">Pallimukku Branch</h4>
                        <span className="bg-[#e8b4b8]/20 text-[#e8b4b8] text-[10px] font-extrabold px-2 py-0.5 rounded">
                          5.0 ★ (67)
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Pallimukku, Kollam</p>
                    </div>
                    {branch === 'pallimukku' && <CheckCircle2 className="w-5 h-5 text-[#e8b4b8]" />}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                  >
                    Continue to Service <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Step 2: Service Selection */}
              {step === 2 && (
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                    Choose Service:
                  </label>

                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-[#0B0B0E] border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option>Signature Haircut & Styling</option>
                    <option>Luxury South Indian Bridal Makeover</option>
                    <option>Beard Sculpting & Hot Towel Shave</option>
                    <option>Gold & Botanical Radiance Facial</option>
                    <option>Deluxe Herbal Pedicure & Manicure</option>
                    <option>Keratin Smooth & Rebonding Treatment</option>
                    <option>Event & Engagement Glam Make-Up</option>
                    <option>Ayurvedic Head & Shoulder Spa</option>
                  </select>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 py-3 rounded-full border border-white/20 text-slate-300 font-bold text-xs"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="w-2/3 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1"
                    >
                      Next Step <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Date, Time & Contact Info */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-300 font-semibold mb-1 block">Date:</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-[#0B0B0E] border border-white/20 rounded-xl px-3 py-2.5 text-white text-xs"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-xs text-slate-300 font-semibold mb-1 block">Time Slot:</label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-[#0B0B0E] border border-white/20 rounded-xl px-3 py-2.5 text-white text-xs"
                      >
                        <option>09:30 AM</option>
                        <option>10:30 AM</option>
                        <option>11:30 AM</option>
                        <option>02:00 PM</option>
                        <option>04:00 PM</option>
                        <option>06:00 PM</option>
                        <option>07:30 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold mb-1 block">Full Name:</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul V."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#0B0B0E] border border-white/20 rounded-xl px-4 py-2.5 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold mb-1 block">Phone Number:</label>
                    <input
                      type="tel"
                      placeholder="e.g. 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#0B0B0E] border border-white/20 rounded-xl px-4 py-2.5 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold mb-1 block">Special Requests / Preferences:</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Hindi speaking stylist preference, bridal trial request"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[#0B0B0E] border border-white/20 rounded-xl px-4 py-2 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-1/3 py-3 rounded-full border border-white/20 text-slate-300 font-bold text-xs"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#f3e5ab] to-[#aa820a] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
                    >
                      Confirm Booking <Sparkles className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center mx-auto mb-4 border border-[#D4AF37]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-serif text-3xl font-bold text-white mb-2">
              Booking Reserved!
            </h3>
            <p className="text-xs text-slate-300 mb-6 max-w-sm mx-auto">
              Thank you <strong className="text-[#D4AF37]">{name}</strong>. Your slot for <strong className="text-white">{service}</strong> at <strong className="text-[#e8b4b8]">{selectedBranchName}</strong> on <strong className="text-white">{date} at {timeSlot}</strong> has been logged!
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageSquare className="w-4 h-4 fill-black" />
                Send Confirmation via WhatsApp
              </a>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-full border border-white/20 text-slate-300 font-bold text-xs hover:text-white"
              >
                Return to Website
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
