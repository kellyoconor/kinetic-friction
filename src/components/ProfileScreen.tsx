import { motion } from 'motion/react';
import { Watch, Smartphone, Wifi, ChevronRight, User, Bell, Zap, Moon, Shield } from 'lucide-react';

const wearableDevices = [
  {
    name: "Apple Watch Ultra",
    status: "Connected",
    icon: Watch,
    statusColor: "text-emerald-500",
    bgGradient: "from-slate-500/20 to-slate-600/20"
  },
  {
    name: "Galaxy Watch 6",
    status: "Available",
    icon: Watch,
    statusColor: "text-slate-400",
    bgGradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    name: "Xfinity Wearable",
    status: "Pair Device",
    icon: Wifi,
    statusColor: "text-slate-400",
    bgGradient: "from-purple-500/20 to-pink-500/20"
  }
];

const settingsOptions = [
  {
    icon: User,
    label: "Profile & Preferences",
    sublabel: "Manage your story style"
  },
  {
    icon: Bell,
    label: "Notifications",
    sublabel: "Chapter alerts & reminders"
  },
  {
    icon: Zap,
    label: "Data & Sync",
    sublabel: "Activity tracking sources"
  },
  {
    icon: Moon,
    label: "Appearance",
    sublabel: "Theme & display settings"
  },
  {
    icon: Shield,
    label: "Privacy & Security",
    sublabel: "Data protection settings"
  }
];

export function ProfileScreen() {
  return (
    <div className="relative w-[393px] h-[852px] overflow-hidden bg-gradient-to-b from-white via-[#F1F5FF] via-[#D4E7FF] to-[#E0E0FF]">
      {/* Ambient glow overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-indigo-100/30 via-transparent to-transparent opacity-60 pointer-events-none" />
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-16 px-6 pb-8"
      >
        <h1 className="text-3xl tracking-tight bg-gradient-to-br from-slate-900 via-slate-700 to-indigo-600 bg-clip-text text-transparent mb-2">
          Settings
        </h1>
        <p className="text-sm text-slate-500">Manage devices and preferences</p>
      </motion.div>

      <div className="relative z-10 px-6 pb-24 overflow-y-auto h-[calc(100%-160px)] scrollbar-hide">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative group mb-8"
        >
          <div className="absolute -inset-[1px] bg-gradient-to-br from-cyan-400 to-purple-400 rounded-[28px] opacity-50 group-hover:opacity-70 blur-lg transition-opacity duration-500" />
          
          <div className="relative backdrop-blur-2xl bg-white/40 border border-white/60 rounded-[28px] p-6 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-cyan-100/30 to-purple-100/20 opacity-60 pointer-events-none" />
            
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 p-[2px]">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-900 to-indigo-900 flex items-center justify-center">
                  <User className="w-8 h-8 text-cyan-300" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg bg-gradient-to-br from-slate-900 to-cyan-800 bg-clip-text text-transparent">
                  Runner_247
                </h3>
                <p className="text-sm text-slate-600 mt-1">24 chapters · Member since Oct 2024</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </div>
        </motion.div>

        {/* Connected Devices Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <p className="text-xs text-slate-500 tracking-wider uppercase mb-4">Connected Devices</p>
          <div className="space-y-3">
            {wearableDevices.map((device, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.01 }}
                className="relative group/device cursor-pointer"
              >
                <div className="absolute -inset-[1px] bg-gradient-to-br from-cyan-300/30 to-purple-300/30 rounded-[24px] opacity-0 group-hover/device:opacity-100 blur-md transition-opacity duration-300" />
                
                <div className="relative backdrop-blur-2xl bg-white/40 border border-white/60 rounded-[24px] p-5 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${device.bgGradient} opacity-40 pointer-events-none`} />
                  
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/50 to-white/20 flex items-center justify-center backdrop-blur-xl border border-white/40">
                      <device.icon className="w-6 h-6 text-slate-700" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm text-slate-800">{device.name}</h4>
                      <p className={`text-xs mt-1 ${device.statusColor}`}>{device.status}</p>
                    </div>
                    {device.status === "Connected" ? (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Settings Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-xs text-slate-500 tracking-wider uppercase mb-4">Preferences</p>
          <div className="space-y-3">
            {settingsOptions.map((option, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.01 }}
                className="backdrop-blur-xl bg-white/30 border border-white/50 rounded-[24px] p-5 flex items-center gap-4 cursor-pointer group/option"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/50 to-white/20 flex items-center justify-center backdrop-blur-xl border border-white/40 group-hover/option:scale-110 transition-transform">
                  <option.icon className="w-5 h-5 text-slate-700" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm text-slate-800">{option.label}</h4>
                  <p className="text-xs text-slate-500 mt-1">{option.sublabel}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-xs text-slate-400 tracking-wide">
            Kinetic Fiction v1.0.0
          </p>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            The story you wear.<br />The light you move through.
          </p>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#E0E0FF] to-transparent pointer-events-none z-20" />
    </div>
  );
}
