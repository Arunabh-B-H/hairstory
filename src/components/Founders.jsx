import React from 'react'
import { motion } from 'framer-motion'
import { Award, Sparkles, Heart, Quote, CheckCircle2 } from 'lucide-react'

export default function Founders() {
  return (
    <section id="founder" className="py-24 bg-[#0B0B0E] relative overflow-hidden">
      {/* Background ambient light */}
      <div className="ambient-glow-1 top-10 right-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-3">
            The Vision Behind Hair Story
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Our Founder & <span className="text-gold-gradient">Philosophy</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Founded with a passion for high-precision styling and royal hospitality, transforming beauty care into an unforgettable personal journey in Kollam.
          </p>
        </div>

        {/* Founder Card Showcase */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/30 gold-glow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Founder Image Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#D4AF37]/40 shadow-2xl group">
                <img
                  src="/images/founder.jpg"
                  alt="Founder of Hair Story Beauty Spa & Salon"
                  className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E] via-transparent to-transparent opacity-80"></div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#0B0B0E]/90 backdrop-blur-md p-4 rounded-xl border border-[#D4AF37]/40">
                  <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider block">
                    Founder & Creative Director
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white">
                    Anitha R. Nair
                  </h3>
                  <span className="text-[11px] text-[#e8b4b8] font-medium">
                    15+ Years in Luxury Makeover Artistry
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Founder Story Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <Quote className="w-12 h-12 text-[#D4AF37]/30 mb-4" />

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-6 leading-snug">
                "Every client brings a unique canvas. Our goal is to craft a <span className="text-gold-gradient italic">timeless style</span> that radiates confidence."
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
                When we launched **Hair Story Beauty Spa & Salon**, our intention was to bridge world-class styling techniques with genuine South Indian hospitality. Whether preparing a bride for her most cherished day at Pallimukku or providing razor-sharp beard grooming at Kadapakkada, we hold every detail to perfection.
              </p>

              {/* Core Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3 bg-[#0B0B0E] p-3.5 rounded-xl border border-white/10">
                  <Award className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-xs mb-0.5">Master Certified Team</h4>
                    <p className="text-[11px] text-slate-400">Stylists trained in international cut & color precision.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-[#0B0B0E] p-3.5 rounded-xl border border-white/10">
                  <Sparkles className="w-5 h-5 text-[#e8b4b8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-xs mb-0.5">Organic Spa Botanicals</h4>
                    <p className="text-[11px] text-slate-400">Premium dermatologically tested luxury skincare products.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-4 border-t border-white/10 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-white font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Two Premier Studios in Kollam
                </span>
                <span className="flex items-center gap-1.5 text-white font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" /> Multi-Lingual Expert Staff
                </span>
              </div>

            </motion.div>

          </div>
        </div>

      </div>
    </section>
  )
}
