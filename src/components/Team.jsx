import React from 'react'
import { motion } from 'framer-motion'
import { Scissors, Crown, Heart, Award, Star } from 'lucide-react'

export default function Team({ onOpenBooking }) {
  const teamMembers = [
    {
      id: 1,
      name: 'Elena Rostova',
      role: 'Senior Hair Creative Director',
      specialty: 'Precision Layers, Balayage & Silk Rebonding',
      experience: '12+ Years Experience',
      image: '/images/team_stylist.jpg',
      icon: Scissors,
      badge: 'Master Hairstylist'
    },
    {
      id: 2,
      name: 'Priya Sundaram',
      role: 'Head Bridal Make-up Director',
      specialty: 'HD South Indian Bridal Makeup, Saree Draping & Hair Flora',
      experience: '10+ Years Experience',
      image: '/images/team_bridal.jpg',
      icon: Crown,
      badge: 'Bridal Specialist'
    },
    {
      id: 3,
      name: 'Rajesh Kumar',
      role: 'Master Barber & Grooming Specialist',
      specialty: 'Razor-Sharp Beard Sculpting, Fades & Hot Towel Spa',
      experience: '9+ Years Experience',
      image: '/images/spa_and_beard.jpg',
      icon: Heart,
      badge: 'Gents Specialist'
    }
  ]

  return (
    <section id="team" className="py-24 bg-[#0B0B0E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-3">
            Master Artisans & Stylists
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Meet Our <span className="text-gold-gradient">Creative Team</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Dedicated specialists with extensive expertise in hair sculpting, bridal couture makeups, and classic gents grooming.
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => {
            const Icon = member.icon
            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-panel glass-panel-hover rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between group"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16161D] via-transparent to-transparent"></div>

                    {/* Badge */}
                    <span className="absolute top-4 left-4 bg-[#0B0B0E]/85 backdrop-blur-md border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      {member.badge}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#e8b4b8] font-semibold mb-1">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{member.role}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                      {member.name}
                    </h3>

                    <p className="text-xs text-slate-300 font-light mb-4 leading-relaxed">
                      {member.specialty}
                    </p>

                    <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium pt-3 border-t border-white/10">
                      <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{member.experience}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onOpenBooking(undefined, `${member.role} consultation`)}
                    className="w-full py-3 rounded-xl bg-[#0B0B0E] hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#aa820a] border border-[#D4AF37]/30 text-[#D4AF37] hover:text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md"
                  >
                    Request Specialist
                  </button>
                </div>

              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
