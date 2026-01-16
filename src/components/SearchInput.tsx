import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
interface SearchInputProps {
  onSearch: (handle: string) => void;
  isLoading: boolean;
}
export function SearchInput({
  onSearch,
  isLoading
}: SearchInputProps) {
  const [value, setValue] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
    }
  };
  return <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto mb-12 group">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500" />

      <div className="relative flex items-center bg-slate-900/80 backdrop-blur-xl rounded-xl border border-white/10 p-2 focus-within:border-neon-cyan/50 transition-colors duration-300 shadow-2xl">
        <div className="pl-4 pr-3 text-slate-400">
          <Search className="w-6 h-6 group-focus-within:text-neon-cyan transition-colors" />
        </div>

        <input type="text" value={value} onChange={e => setValue(e.target.value)} placeholder="Search for a handle (e.g. $alice)" className="flex-1 bg-transparent border-none outline-none text-white placeholder-slate-500 text-lg py-3 font-medium" disabled={isLoading} />

        <button type="submit" disabled={!value.trim() || isLoading} className="ml-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 group/btn">
          <span>Search</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </form>;
}