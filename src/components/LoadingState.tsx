import React from 'react';
import { motion } from 'framer-motion';
export function LoadingState() {
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="w-full glass-panel rounded-2xl p-8 border border-white/10">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Avatar Skeleton */}
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-white/5 animate-pulse border border-white/10" />
          <div className="absolute inset-0 rounded-full bg-neon-purple/10 blur-xl animate-pulse" />
        </div>

        {/* Content Skeleton */}
        <div className="flex-1 w-full space-y-6">
          {/* Handle Name */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <div className="h-10 w-48 bg-white/10 rounded-lg animate-pulse" />
            <div className="h-6 w-32 bg-white/5 rounded-lg animate-pulse" />
          </div>

          {/* Address Box */}
          <div className="w-full h-14 bg-white/5 rounded-xl border border-white/5 animate-pulse" />

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white/5 rounded-xl border border-white/5 animate-pulse" />)}
          </div>
        </div>
      </div>
    </motion.div>;
}