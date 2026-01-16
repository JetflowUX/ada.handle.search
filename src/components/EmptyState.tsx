import React from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
export function EmptyState() {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} exit={{
    opacity: 0,
    y: -20
  }} className="flex flex-col items-center justify-center py-20 text-center">
      <div className="relative mb-6 group">
        <div className="absolute inset-0 bg-neon-cyan/20 blur-xl rounded-full group-hover:bg-neon-cyan/30 transition-all duration-500" />
        <div className="relative p-6 rounded-full bg-white/5 border border-white/10 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
          <Search className="w-12 h-12 text-neon-cyan/80" />
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mb-2">
        Ready to explore?
      </h3>
      <p className="text-slate-400 max-w-xs mx-auto">
        Enter a <span className="text-neon-cyan font-mono">$handle</span> above
        to visualize its profile data on the blockchain.
      </p>
    </motion.div>;
}