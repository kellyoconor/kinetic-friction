import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HomeScreen } from './components/HomeScreen';
import { StoryScreen } from './components/StoryScreen';
import { LibraryScreen } from './components/LibraryScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { HeroFrame } from './components/HeroFrame';
import { Home, BookOpen, Library, Settings } from 'lucide-react';

type Screen = 'hero' | 'home' | 'story' | 'library' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('hero');

  const screens = {
    hero: <HeroFrame />,
    home: <HomeScreen />,
    story: <StoryScreen />,
    library: <LibraryScreen />,
    profile: <ProfileScreen />
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-8 gap-8">
      {/* Screen Navigation */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex gap-3 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-2"
      >
        {[
          { id: 'hero', label: 'Hero', icon: null },
          { id: 'home', label: 'Home', icon: Home },
          { id: 'story', label: 'Story', icon: BookOpen },
          { id: 'library', label: 'Library', icon: Library },
          { id: 'profile', label: 'Profile', icon: Settings }
        ].map((screen) => (
          <motion.button
            key={screen.id}
            onClick={() => setCurrentScreen(screen.id as Screen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              currentScreen === screen.id
                ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {screen.icon && <screen.icon className="w-4 h-4" />}
            <span className="text-sm">{screen.label}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Phone Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        {/* Phone Shadow */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 blur-3xl opacity-60" />
        
        {/* iPhone 15 Pro Frame */}
        <div className="relative bg-slate-900 rounded-[60px] p-3 shadow-2xl border border-slate-800">
          {/* Dynamic Island */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-9 bg-black rounded-full z-50" />
          
          {/* Screen Container */}
          <div className="relative rounded-[50px] overflow-hidden bg-black">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {screens[currentScreen]}
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-36 h-1.5 bg-white/30 rounded-full" />
        </div>
      </motion.div>

      {/* Info Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center"
      >
        <p className="text-sm text-slate-400 tracking-wide">
          iPhone 15 Pro (1179 × 2556) · Designed for iOS
        </p>
        <p className="text-xs text-slate-600 mt-2">
          Premium Neon-Glass OS · NBCUniversal meets Apple
        </p>
      </motion.div>
    </div>
  );
}
