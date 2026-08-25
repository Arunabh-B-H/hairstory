import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Play, Quote, CheckCircle, ExternalLink, MapPin, X } from 'lucide-react'
import { BRANCH_DATA } from '../data/branches'

const GoogleLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
)

export default function Reviews({ selectedBranch }) {
  const [activeVideo, setActiveVideo] = useState(null)
  const activeKey = selectedBranch || 'kadapakkada'
  const activeBranchData = BRANCH_DATA[activeKey] || BRANCH_DATA['kadapakkada']

  const reviewsByBranch = {
    kadapakkada: {
      branchName: 'Kadapakkada Studio',
      rating: '4.5',
      reviewsCount: 136,
      mapLink: BRANCH_DATA.kadapakkada.mapUrl,
      reviews: [
        {
          id: 'k1',
          author: 'Aakash Pavan',
          badge: 'Local Guide · 28 reviews',
          rating: 5,
          time: '11 months ago',
          text: 'Had to wait a bit for haircut due to queue , haircut and beard trimming was done beautifully, barbers had proper knowledge about how to cut and shape beard with precision and care . Also appropriate pricing for the services …',
          tag: 'Haircut & Beard Trimming'
        },
        {
          id: 'k2',
          author: 'Vigil Always',
          badge: 'Local Guide · 306 reviews',
          rating: 5,
          time: '2 years ago',
          text: 'Hair story saloon is a good saloon for gents and kids in town limit. They are close to NH and the best thing is they have enough parking space. Also the service is good and appreciable. I had a hair cut for my son and they handled it properly.',
          tag: 'Gents & Kids Salon'
        },
        {
          id: 'k3',
          author: 'razal muhammed',
          badge: 'Local Guide · 269 reviews',
          rating: 5,
          time: '2 years ago',
          text: 'Good hair cut. 130 Inr they have charged for the hair cut only. Staff is good behaviour. Ambience is OK. Good number of staff to support the rush. Car/bike parking space available.',
          tag: 'Haircut (₹130)'
        }
      ]
    },
    pallimukku: {
      branchName: 'Pallimukku Studio',
      rating: '5.0',
      reviewsCount: 67,
      mapLink: BRANCH_DATA.pallimukku.mapUrl,
      reviews: [
        {
          id: 'p1',
          author: 'RINOJ R',
          badge: '2 reviews · 5 photos',
          rating: 5,
          time: '4 years ago',
          text: "I've been a regular customer here and I have been impressed with how friendly the colleagues are with helpful advice with the style choice for hair to making customers more welcome when entering. Make sure to book over the phone before entering as I wasn't aware with that system at first. You are also assigned with a specific barber who would know how your hairstyle is which is better than having a haircut with different people at a time who doesn't know your hairstyle. I strongly recommended this to my all friends... ❤️",
          tag: 'Regular Customer Choice'
        },
        {
          id: 'p2',
          author: 'Muhammed Shameer',
          badge: 'Local Guide · 181 reviews',
          rating: 5,
          time: '2 years ago',
          text: 'Good experience and Nice service..',
          tag: 'Overall Service'
        },
        {
          id: 'p3',
          author: 'shabna shabi',
          badge: '4 reviews',
          rating: 5,
          time: '4 years ago',
          text: 'Very good experience....nice ambience.. ❤️',
          tag: 'Studio Ambience'
        },
        {
          id: 'p4',
          author: 'Anu Jp',
          badge: '2 reviews',
          rating: 5,
          time: '4 years ago',
          text: 'Good service... 👍 Services: Haircut',
          tag: 'Haircut Service'
        },
        {
          id: 'p5',
          author: 'Rishad Nazar',
          badge: 'Local Guide · 189 reviews',
          rating: 5,
          time: '10 months ago',
          text: 'Nlla hair cutting',
          tag: 'Haircut'
        },
        {
          id: 'p6',
          author: 'Vysakh P',
          badge: 'Local Guide · 35 reviews',
          rating: 5,
          time: '4 years ago',
          text: 'Outstanding',
          tag: '5.0 Score'
        }
      ]
    }
  }

  const currentStoreData = reviewsByBranch[activeKey] || reviewsByBranch.kadapakkada

  const videoTestimonials = [
    {
      id: 1,
      title: "Bridal Transformation",
      client: "Divya & Arun",
      branch: "Pallimukku Studio",
      duration: "0:12",
      thumbnail: "/images/bridal_makeover.jpg"
    },
    {
      id: 2,
      title: "Master Hair Styling",
      client: "Rohan Verma",
      branch: "Kadapakkada Studio",
      duration: "0:08",
      thumbnail: "/images/hair_styling.jpg"
    },
    {
      id: 3,
      title: "Beard & Spa Session",
      client: "Karthik Nair",
      branch: "Kadapakkada Studio",
      duration: "0:15",
      thumbnail: "/images/spa_and_beard.jpg"
    }
  ]

  return (
    <section id="reviews" className="py-20 bg-[#0B0B0E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-2">
            Verified Google Reviews
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Google Reviews for <span className="text-gold-gradient">{activeBranchData.shortName}</span>
          </h2>
          <p className="text-slate-400 text-sm font-light">
            Showing authentic Google Maps customer feedback specifically for the <strong className="text-white font-medium">{activeBranchData.name}</strong>.
          </p>
        </div>

        {/* Selected Shop Google Score Summary Bar */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="max-w-xl mx-auto mb-12"
          >
            <a
              href={currentStoreData.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-5 rounded-2xl flex items-center justify-between border border-[#D4AF37]/40 gold-glow group"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                  <GoogleLogo />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {currentStoreData.branchName}
                    </h3>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                      Verified Google Reviews
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">
                    {currentStoreData.reviewsCount} Google Reviews logged
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-[#0B0B0E] px-4 py-2 rounded-xl border border-[#D4AF37]/50">
                <span className="font-serif text-2xl font-black text-[#D4AF37]">
                  {currentStoreData.rating}
                </span>
                <div className="flex flex-col">
                  <div className="flex text-[#D4AF37]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <span className="text-[9px] text-[#e8b4b8] flex items-center gap-0.5 mt-0.5">
                    Google Rating <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </div>
              </div>
            </a>
          </motion.div>
        </AnimatePresence>

        {/* Selected Shop Specific Reviews Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeKey}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          >
            {currentStoreData.reviews.map((rev) => (
              <div
                key={rev.id}
                className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between relative border border-white/10 group"
              >
                {/* Top Google Badge Header */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <GoogleLogo />
                    <div>
                      <h4 className="font-bold text-white text-sm flex items-center gap-1">
                        {rev.author}
                      </h4>
                      <span className="text-[10px] text-slate-400 block font-medium">
                        {rev.badge}
                      </span>
                    </div>
                  </div>

                  <span className="bg-[#D4AF37]/15 text-[#D4AF37] text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-[#D4AF37]/30">
                    {rev.tag}
                  </span>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-[#D4AF37]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-500">
                    {rev.time}
                  </span>
                </div>

                {/* Review Text Body */}
                <p className="text-slate-200 text-xs italic font-light leading-relaxed mb-4 flex-1">
                  "{rev.text}"
                </p>

                {/* Footer Tag */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="flex items-center gap-1 text-[#e8b4b8] font-semibold">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Verified Customer
                  </span>
                  <span>Google Maps Review</span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Video Testimonials Section */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold block">
                Visual Stories
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Client Transformation Reels
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {videoTestimonials.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveVideo(vid)}
                className="relative h-64 rounded-2xl overflow-hidden glass-panel group cursor-pointer border border-[#D4AF37]/30"
              >
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#D4AF37]/90 text-black flex items-center justify-center shadow-lg group-hover:scale-115 transition-transform duration-300">
                    <Play className="w-6 h-6 fill-black ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-white text-base">
                      {vid.title}
                    </h4>
                    <span className="text-xs text-[#e8b4b8] block">
                      {vid.client} · {vid.branch}
                    </span>
                  </div>

                  <span className="bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-2 py-1 rounded">
                    {vid.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Video Modal Preview */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#16161D] rounded-3xl p-6 border border-[#D4AF37] max-w-lg w-full relative"
            >
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-2"
              >
                <X className="w-6 h-6" />
              </button>

              <h3 className="font-serif text-2xl font-bold text-white mb-1">
                {activeVideo.title}
              </h3>
              <p className="text-xs text-[#e8b4b8] mb-4">
                {activeVideo.client} ({activeVideo.branch})
              </p>

              <div className="relative rounded-2xl overflow-hidden aspect-video bg-black flex items-center justify-center mb-4 border border-white/10">
                <img src={activeVideo.thumbnail} className="w-full h-full object-cover filter brightness-50" />
                <div className="absolute text-center p-4">
                  <Play className="w-12 h-12 text-[#D4AF37] mx-auto mb-2 animate-bounce" />
                  <span className="text-white text-sm font-semibold block">
                    Hair Story Transformation Story
                  </span>
                  <span className="text-xs text-slate-400">
                    Duration: {activeVideo.duration}
                  </span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setActiveVideo(null)}
                  className="px-5 py-2 rounded-full bg-[#D4AF37] text-black font-bold text-xs"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
