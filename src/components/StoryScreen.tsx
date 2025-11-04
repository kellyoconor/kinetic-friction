import { motion, useScroll, useTransform } from 'motion/react';
import { Play, Pause, Volume2, ChevronDown, Sparkles } from 'lucide-react';
import { useState, useRef } from 'react';

export function StoryScreen() {
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6]);

  return (
    <div className="relative w-[393px] h-[852px] overflow-hidden bg-gradient-to-b from-[#0A0A1A] via-[#1A1A2E] to-[#0F172A]">
      {/* Parallax Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/30 via-purple-950/20 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,240,0.1),transparent_50%)]" />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 blur-3xl"
        />
      </motion.div>

      {/* Content Container with Scroll */}
      <div ref={containerRef} className="relative z-10 h-full overflow-y-auto scrollbar-hide">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="sticky top-0 z-20 backdrop-blur-xl bg-slate-950/40 border-b border-white/10"
        >
          <div className="px-6 py-4 flex items-center justify-between">
            <ChevronDown className="w-6 h-6 text-white/60" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00FFF0] animate-pulse" />
              <span className="text-xs text-white/60 tracking-wider uppercase">Chapter Active</span>
            </div>
          </div>
        </motion.div>

        {/* Story Content */}
        <motion.div style={{ opacity }} className="px-6 pt-12 pb-32">
          {/* Chapter Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 mb-6">
              <span className="text-xs tracking-wider uppercase text-cyan-300">Epic · Velocity</span>
            </div>
            <h1 className="text-4xl tracking-tight mb-4 bg-gradient-to-br from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent leading-tight">
              The Runner's Paradox
            </h1>
            <p className="text-sm text-slate-400 tracking-wide">Chapter 1 · Generated from your 3.2 mi run</p>
          </motion.div>

          {/* Story Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.6 }}
            className="space-y-6 text-slate-200 leading-relaxed"
          >
            <p className="text-lg first-letter:text-5xl first-letter:font-bold first-letter:text-cyan-400 first-letter:mr-1 first-letter:float-left first-letter:leading-none first-letter:mt-1">
              The city streets dissolve beneath your feet, each footfall a ripple in the fabric of something larger. Your heart — 142 beats per minute — drums a code that only the night can decipher.
            </p>
            
            <p>
              Twenty-four minutes. That's all it took for the world to shift. The streetlights blur into ribbons of amber and cyan, painting trajectories of motion only you can see. You're not just running — you're writing reality with velocity.
            </p>

            <p>
              3.2 miles. Every stride bends the membrane between what is and what could be. Your pulse accelerates, and somewhere in the quantum foam of the universe, a door cracks open. Light spills through — iridescent, impossible, alive.
            </p>

            <p>
              The watch on your wrist glows with data you can't quite comprehend. Distance. Time. Heartbeat. But beneath those numbers, something else pulses. A message. A warning. An invitation.
            </p>

            <p>
              You slow to a stop at the corner of Fifth and Meridian. Your breath creates clouds of vapor that hang in the air longer than they should, crystallizing into fractals that spell out coordinates you've never seen but somehow recognize.
            </p>

            <p className="text-cyan-300 italic">
              "Every runner moves through time. But tonight, time moves through you."
            </p>

            <p>
              The voice doesn't come from anywhere. It's woven into the rhythm of your cooling heartbeat, threaded through the midnight frequency of the city itself. You look down at your hands — they're traced with faint lines of light, following your veins like circuit paths.
            </p>

            <p>
              This is what happens when motion becomes meaning. When fitness data transcends metrics and becomes narrative. You are no longer just tracking your run. The run is tracking something far greater.
            </p>
          </motion.div>

          {/* Holographic "Tap-to-Own" Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative w-full group/hologram overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-cyan-500/30 rounded-2xl blur-xl group-hover/hologram:blur-2xl transition-all" />
              <div className="relative backdrop-blur-xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border border-cyan-400/40 rounded-2xl px-8 py-5 flex items-center justify-center gap-3">
                <Sparkles className="w-5 h-5 text-cyan-300" />
                <span className="bg-gradient-to-r from-cyan-200 via-white to-purple-200 bg-clip-text text-transparent tracking-wide">
                  Tap to Own This Chapter
                </span>
              </div>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Fixed Narration Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 z-30"
      >
        <div className="px-6 pb-10 pt-6 backdrop-blur-2xl bg-gradient-to-t from-slate-950/90 via-slate-950/80 to-transparent border-t border-white/10">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '45%' }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-pulse" />
              </motion.div>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-slate-500">1:24</span>
              <span className="text-xs text-slate-500">3:08</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center"
            >
              <Volume2 className="w-5 h-5 text-cyan-300" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="relative w-16 h-16 group/play"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-purple-400 rounded-full opacity-90 group-hover/play:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-300 to-purple-300 rounded-full blur-xl opacity-60" />
              <div className="relative w-full h-full flex items-center justify-center">
                {isPlaying ? (
                  <Pause className="w-7 h-7 text-white fill-white" />
                ) : (
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                )}
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center"
            >
              <span className="text-xs text-cyan-300">1.5×</span>
            </motion.button>
          </div>

          <p className="text-center text-xs text-slate-500 mt-4 tracking-wide">
            Narration by Neural Voice Engine
          </p>
        </div>
      </motion.div>
    </div>
  );
}
