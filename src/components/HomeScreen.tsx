import { motion } from 'motion/react';
import { Heart, Clock, TrendingUp, Sparkles } from 'lucide-react';

export function HomeScreen() {
  return (
    <div className="relative w-[393px] h-[852px] overflow-hidden bg-gradient-to-b from-white via-[#F1F5FF] via-[#D4E7FF] to-[#E0E0FF]">
      {/* Ambient glow overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-100/30 via-transparent to-transparent opacity-60 pointer-events-none" />
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 pt-16 px-6"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-slate-500 tracking-wide uppercase mb-1">Tuesday, November 4</p>
            <h1 className="text-3xl tracking-tight bg-gradient-to-br from-slate-900 via-slate-700 to-cyan-600 bg-clip-text text-transparent">
              Today's Chapter
            </h1>
          </div>
          <motion.div
            animate={{ rotate: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="w-6 h-6 text-cyan-500" />
          </motion.div>
        </div>
      </motion.div>

      {/* Main Chapter Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-6 mt-8"
      >
        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute -inset-[1px] bg-gradient-to-br from-cyan-400 via-purple-300 to-cyan-300 rounded-[32px] opacity-50 blur-xl group-hover:opacity-70 transition-opacity duration-500" />
          
          {/* Glass card */}
          <div className="relative backdrop-blur-2xl bg-white/40 border border-white/60 rounded-[32px] p-8 shadow-2xl overflow-hidden">
            {/* Iridescent overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-cyan-100/30 to-purple-100/20 opacity-60 pointer-events-none" />
            
            {/* Refraction effect */}
            <motion.div 
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
            />

            <div className="relative z-10">
              {/* Genre Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 mb-6">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#00FFF0] to-[#FF8CEB] animate-pulse" />
                <span className="text-xs tracking-wider uppercase text-cyan-700">Epic · Velocity</span>
              </div>

              {/* Story Title */}
              <h2 className="text-2xl tracking-tight mb-3 bg-gradient-to-br from-slate-900 via-cyan-800 to-purple-900 bg-clip-text text-transparent">
                The Runner's Paradox
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                Every stride bends time. Your heartbeat echoes through dimensions unseen. Tonight's chapter awaits.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <TrendingUp className="w-4 h-4 text-cyan-500" />
                  </div>
                  <p className="text-xl bg-gradient-to-br from-slate-900 to-cyan-700 bg-clip-text text-transparent">
                    3.2 mi
                  </p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Distance</p>
                </div>
                <div className="text-center border-x border-white/40">
                  <div className="flex items-center justify-center mb-2">
                    <Clock className="w-4 h-4 text-purple-500" />
                  </div>
                  <p className="text-xl bg-gradient-to-br from-slate-900 to-purple-700 bg-clip-text text-transparent">
                    24:16
                  </p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Duration</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Heart className="w-4 h-4 text-pink-500" />
                  </div>
                  <p className="text-xl bg-gradient-to-br from-slate-900 to-pink-700 bg-clip-text text-transparent">
                    142
                  </p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Avg BPM</p>
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full group/btn overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-2xl opacity-90 group-hover/btn:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-2xl blur-lg opacity-60 group-hover/btn:opacity-80 transition-opacity" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                />
                <div className="relative px-8 py-4 flex items-center justify-center gap-3">
                  <Sparkles className="w-5 h-5 text-white" />
                  <span className="text-white tracking-wide">Write Your Next Chapter</span>
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recent Activity Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 mx-6 mt-8"
      >
        <p className="text-xs text-slate-500 tracking-wider uppercase mb-4">Recent Chapters</p>
        <div className="space-y-3">
          {[
            { title: "Velocity Protocol", genre: "Serene", time: "Yesterday" },
            { title: "Midnight Frequency", genre: "Mystery", time: "2 days ago" }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.01 }}
              className="backdrop-blur-xl bg-white/30 border border-white/50 rounded-2xl p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-sm text-slate-800">{item.title}</p>
                <p className="text-xs text-slate-500 mt-1">{item.genre} · {item.time}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-400/30 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#00FFF0] to-[#FF8CEB]" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
