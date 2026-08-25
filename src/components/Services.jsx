import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Scissors, Sparkles, Heart, Crown, Clock, Calendar, CheckCircle2, ChevronRight } from 'lucide-react'

export default function Services({ onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'hair', label: 'Hair & Styling', icon: Scissors },
    { id: 'makeup', label: 'Bridal & Make-Up', icon: Crown },
    { id: 'spa', label: 'Spa & Facials', icon: Sparkles },
    { id: 'men', label: "Men's Grooming", icon: Heart }
  ]

  const servicesData = [
    {
      id: 'haircut-styling',
      category: 'hair',
      title: 'Signature Haircut & Styling',
      description: 'Precision layered cuts, fade styling, and customized texture work tailored to your face shape.',
      duration: '45 mins',
      price: '₹450 - ₹1,200',
      branches: ['Kadapakkada', 'Pallimukku'],
      popular: true
    },
    {
      id: 'bridal-makeup',
      category: 'makeup',
      title: 'Luxury South Indian Bridal Makeover',
      description: 'Comprehensive high-definition bridal makeup, saree draping, hair floral arrangement, and jewelry styling.',
      duration: '3 hours',
      price: '₹12,000 - ₹25,000',
      branches: ['Kadapakkada', 'Pallimukku'],
      popular: true
    },
    {
      id: 'beard-grooming',
      category: 'men',
      title: 'Beard Sculpting & Hot Towel Shave',
      description: 'Razor-sharp precision beard shaping, hot towel steam treat, razor contouring, and nourishing beard oil massage.',
      duration: '30 mins',
      price: '₹250 - ₹600',
      branches: ['Kadapakkada', 'Pallimukku'],
      popular: false
    },
    {
      id: 'glow-facial',
      category: 'spa',
      title: 'Gold & Botanical Radiance Facial',
      description: 'Deep pore cleansing, jade roller massage, gold foil hydration pack, and neck strain relief.',
      duration: '60 mins',
      price: '₹1,500 - ₹3,500',
      branches: ['Pallimukku'],
      popular: true
    },
    {
      id: 'spa-pedicure-manicure',
      category: 'spa',
      title: 'Deluxe Herbal Pedicure & Manicure',
      description: 'Exfoliating foot soak, nail shaping, cuticle nourishment, Dead Sea salt scrub, and relaxing massage.',
      duration: '75 mins',
      price: '₹1,200 - ₹2,200',
      branches: ['Kadapakkada', 'Pallimukku'],
      popular: false
    },
    {
      id: 'hair-keratin',
      category: 'hair',
      title: 'Keratin Smooth & Rebonding Treatment',
      description: 'Frizz elimination, silk protein deep conditioning, and long-lasting glossy hair texture restoration.',
      duration: '2.5 hours',
      price: '₹4,500 - ₹9,000',
      branches: ['Kadapakkada', 'Pallimukku'],
      popular: false
    },
    {
      id: 'party-makeup',
      category: 'makeup',
      title: 'Event & Engagement Glam Make-Up',
      description: 'Airbrush finish makeup with long-stay formula for weddings, parties, and festive celebrations.',
      duration: '90 mins',
      price: '₹3,500 - ₹7,500',
      branches: ['Kadapakkada', 'Pallimukku'],
      popular: false
    },
    {
      id: 'head-massage-spa',
      category: 'spa',
      title: 'Ayurvedic Warm Oil Head & Shoulder Spa',
      description: 'Aromatherapy scalp massage using traditional warm oils for stress relief and root revitalization.',
      duration: '45 mins',
      price: '₹750 - ₹1,400',
      branches: ['Pallimukku'],
      popular: false
    }
  ]

  const filteredServices = activeCategory === 'all'
    ? servicesData
    : servicesData.filter(s => s.category === activeCategory)

  return (
    <section id="services" className="py-24 bg-[#0B0B0E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-[#e8b4b8] font-bold block mb-3">
            Bespoke Treatments & Pricing
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Curated <span className="text-gold-gradient">Salon & Spa Services</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Every service is crafted with high-precision techniques, international organic brands, and dedicated attention to detail.
          </p>
        </div>

        {/* Filter Categories Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black border-transparent shadow-lg shadow-[#D4AF37]/20 scale-105'
                    : 'bg-[#16161D]/80 text-slate-300 border-white/10 hover:border-[#D4AF37]/40 hover:text-white'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Services Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between relative group border border-white/10"
              >
                {/* Popular badge */}
                {service.popular && (
                  <span className="absolute -top-3 right-6 bg-gradient-to-r from-[#D4AF37] to-[#aa820a] text-black text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-md">
                    ★ Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between text-xs text-[#e8b4b8] font-medium mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {service.duration}
                    </span>
                    <span className="text-[#D4AF37] font-bold text-sm">
                      {service.price}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-2">
                    {service.title}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400">
                    <span>Available at: </span>
                    <span className="text-white font-semibold">{service.branches.join(' & ')}</span>
                  </div>

                  <button
                    onClick={() => onOpenBooking(undefined, service.title)}
                    className="p-2 rounded-full bg-[#0B0B0E] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black transition-colors duration-300"
                    title="Book Service"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}
