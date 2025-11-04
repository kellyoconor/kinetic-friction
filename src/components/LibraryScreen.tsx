import { motion } from 'motion/react';
import { Search, Filter, TrendingUp, Clock, Heart } from 'lucide-react';

const storyCards = [
  {
    title: "The Runner's Paradox",
    genre: ["Epic", "Velocity"],
    date: "Today",
    stats: { distance: "3.2 mi", time: "24:16", bpm: "142" },
    gradient: "from-cyan-500/20 to-purple-500/20",
    glow: "from-cyan-400 to-purple-400"
  },
  {
    title: "Velocity Protocol",
    genre: ["Serene", "Mystery"],
    date: "Yesterday",
    stats: { distance: "5.1 mi", time: "38:42", bpm: "128" },
    gradient: "from-blue-500/20 to-cyan-500/20",
    glow: "from-blue-400 to-cyan-400"
  },
  {
    title: "Midnight Frequency",
    genre: ["Epic", "Mystery"],
    date: "Nov 2",
    stats: { distance: "2.8 mi", time: "19:30", bpm: "155" },
    gradient: "from-purple-500/20 to-pink-500/20",
    glow: "from-purple-400 to-pink-400"
  },
  {
    title: "Echoes of Motion",
    genre: ["Serene"],
    date: "Nov 1",
    stats: { distance: "4.3 mi", time: "32:15", bpm: "135" },
    gradient: "from-emerald-500/20 to-cyan-500/20",
    glow: "from-emerald-400 to-cyan-400"
  },
  {
    title: "Quantum Stride",
    genre: ["Velocity", "Epic"],
    date: "Oct 31",
    stats: { distance: "6.2 mi", time: "45:20", bpm: "148" },
    gradient: "from-cyan-500/20 to-indigo-500/20",
    glow: "from-cyan-400 to-indigo-400"
  },
  {
    title: "Silent Momentum",
    genre: ["Serene", "Mystery"],
    date: "Oct 30",
    stats: { distance: "3.7 mi", time: "28:05", bpm: "122" },
    gradient: "from-slate-500/20 to-cyan-500/20",
    glow: "from-slate-400 to-cyan-400"
  }
];

export function LibraryScreen() {
  return (
    <div className="relative w-[393px] h-[852px] overflow-hidden bg-gradient-to-b from-white via-[#F1F5FF] via-[#D4E7FF] to-[#E0E0FF]">
      {/* Ambient glow overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-100/30 via-transparent to-transparent opacity-60 pointer-events-none" />
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-16 px-6"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl tracking-tight bg-gradient-to-br from-slate-900 via-slate-700 to-purple-600 bg-clip-text text-transparent">
              Your Library
            </h1>
            <p className="text-sm text-slate-500 mt-1">24 chapters collected</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search chapters..."
              className="w-full pl-11 pr-4 py-3 backdrop-blur-xl bg-white/40 border border-white/60 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:border-cyan-400/60 transition-colors"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-2xl backdrop-blur-xl bg-white/40 border border-white/60 flex items-center justify-center"
          >
            <Filter className="w-5 h-5 text-slate-600" />
          </motion.button>
        </div>

        {/* Genre Filter Pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-6">
          {["All", "Epic", "Velocity", "Serene", "Mystery"].map((genre, index) => (
            <motion.button
              key={genre}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-xs tracking-wider uppercase ${
                index === 0
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                  : "backdrop-blur-xl bg-white/30 border border-white/50 text-slate-600"
              }`}
            >
              {genre}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Story Cards Grid */}
      <div className="relative z-10 px-6 pb-24 overflow-y-auto h-[calc(100%-280px)] scrollbar-hide">
        <div className="space-y-4">
          {storyCards.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="relative group cursor-pointer"
            >
              {/* Glow effect */}
              <div className={`absolute -inset-[1px] bg-gradient-to-br ${story.glow} rounded-[28px] opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-500`} />
              
              {/* Glass card */}
              <div className="relative backdrop-blur-2xl bg-white/40 border border-white/60 rounded-[28px] p-6 overflow-hidden">
                {/* Iridescent overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient} opacity-60 pointer-events-none`} />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg tracking-tight bg-gradient-to-br from-slate-900 to-cyan-800 bg-clip-text text-transparent mb-2">
                        {story.title}
                      </h3>
                      <p className="text-xs text-slate-500">{story.date}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/50 to-white/20 flex items-center justify-center backdrop-blur-xl">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${story.glow}`} />
                    </div>
                  </div>

                  {/* Genre Tags */}
                  <div className="flex gap-2 mb-4">
                    {story.genre.map((tag, i) => (
                      <div
                        key={i}
                        className="px-3 py-1 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/30 to-white/20 border border-white/40"
                      >
                        <span className="text-xs tracking-wider uppercase text-slate-700">
                          {tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/40">
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-cyan-600" />
                      <span className="text-xs text-slate-600">{story.stats.distance}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-purple-600" />
                      <span className="text-xs text-slate-600">{story.stats.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-pink-600" />
                      <span className="text-xs text-slate-600">{story.stats.bpm}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#E0E0FF] to-transparent pointer-events-none z-20" />
    </div>
  );
}
