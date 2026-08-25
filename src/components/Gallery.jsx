import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Sparkles, MapPin } from 'lucide-react'

export default function Gallery() {
  const [filter, setFilter] = useState('all')

  const galleryItems = [
    {
      id: 1,
      title: 'Luxury Studio Ambience',
      category: 'interior',
      image: '/images/hero_salon_bg.jpg',
      tag: 'Kadapakkada & Pallimukku'
    },
    {
      id: 2,
      title: 'South Indian Bridal Makeover',
      category: 'bridal',
      image: '/images/bridal_makeover.jpg',
      tag: 'Wedding Special'
    },
    {
      id: 3,
      title: 'Precision Cut & Blow Styling',
      category: 'hair',
      image: '/images/hair_styling.jpg',
      tag: 'Hair Story Signature'
    },
    {
      id: 4,
      title: 'Barber Beard Sculpting & Spa',
      category: 'grooming',
      image: '/images/spa_and_beard.jpg',
      tag: 'Gents Lounge'
    }
  ]

  const filtered = filter === 'all'
    ? galleryItems
    : galleryItems.filter(g => g.category === filter)

  return (
    <section id="gallery" className="py-24 bg-[#0B0B0E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-3">
            Visual Craftsmanship
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Studio Showcase & <span className="text-gold-gradient">Gallery</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            A glimpse into the artistry, ambience, and transformations created daily at Hair Story Beauty Spa & Salon.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 'all', label: 'All Showcase' },
            { id: 'interior', label: 'Salon Ambience' },
            { id: 'bridal', label: 'Bridal Makeover' },
            { id: 'hair', label: 'Haircut & Styling' },
            { id: 'grooming', label: 'Beard & Spa' }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                filter === btn.id
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20'
                  : 'bg-[#16161D] text-slate-300 hover:text-white border border-white/10'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden glass-panel h-80 border border-white/10 shadow-xl cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"></div>

                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] mb-1">
                    {item.tag}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#f3e5ab] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}
