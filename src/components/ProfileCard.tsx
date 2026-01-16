import React, { useState } from 'react';
import { Copy, Check, Globe, Twitter, FileText, Share2, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
interface Asset {
  name: string;
  policyId: string;
  quantity: string;
  image?: string;
  fingerprint: string;
}

interface ProfileData {
  handle: string;
  address: string;
  avatar: string;
  balance: string;
  stakePool: {
    ticker: string;
    name: string;
    id: string;
  };
  assets: Asset[];
  metadata: {
    website?: string;
    twitter?: string;
    bio?: string;
  };
}
interface ProfileCardProps {
  data: ProfileData;
}
export function ProfileCard({
  data
}: ProfileCardProps) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(data.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const handleShare = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('handle', data.handle.startsWith('$') ? data.handle.slice(1) : data.handle);
    navigator.clipboard.writeText(url.toString());
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return <motion.div variants={container} initial="hidden" animate="show" className="w-full glass-panel rounded-3xl p-8 md:p-10 border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.3)] relative overflow-hidden">
    {/* Background Decorative Elements */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 blur-[100px] rounded-full pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/10 blur-[100px] rounded-full pointer-events-none" />

    <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start">
      {/* Avatar Section */}
      <motion.div variants={item} className="relative group">
        <motion.div animate={{
          y: [-5, 5, -5]
        }} transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut'
        }} className="relative z-10">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-br from-neon-cyan via-neon-purple to-neon-pink">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden relative">
              <img src={data.avatar} alt={data.handle} className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>

        {/* Glow Ring */}
        <div className="absolute inset-0 rounded-full bg-neon-cyan/20 blur-xl scale-110 group-hover:scale-125 transition-transform duration-500" />
      </motion.div>

      {/* Info Section */}
      <div className="flex-1 w-full text-center md:text-left">
        <motion.div variants={item}>
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-400 mb-2">
            {data.handle}
          </h2>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6">
            <div className="flex items-center gap-2 text-neon-cyan/80 text-sm font-medium tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
              Verified Handle
            </div>
            <button onClick={handleShare} className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white text-xs transition-all">
              {shared ? <><Check className="w-3 h-3" /> Copied!</> : <><Share2 className="w-3 h-3" /> Share</>}
            </button>
          </div>
        </motion.div>

        {/* Address Box */}
        <motion.div variants={item} className="mb-8">
          <div className="group relative overflow-hidden bg-black/30 hover:bg-black/40 border border-white/10 hover:border-neon-purple/50 rounded-xl p-4 transition-all duration-300">
            <div className="flex items-center justify-between gap-4">
              <div onClick={handleCopy} className="flex flex-col items-start cursor-pointer flex-1 min-w-0">
                <span className="text-xs text-slate-500 uppercase tracking-widest mb-1 font-semibold">
                  Resolved Address
                </span>
                <code className="font-mono text-slate-300 text-sm md:text-base break-all">
                  {data.address}
                </code>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={handleCopy} className={`p-2 rounded-lg transition-colors ${copied ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'}`} title="Copy Address">
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
                <a href={`https://cardanoscan.io/address/${data.address}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors" title="View on Cardanoscan">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Metadata Grid */}
        <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.metadata.website && <a href={data.metadata.website.startsWith('http') ? data.metadata.website : `https://${data.metadata.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all group">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
              <Globe className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Website</span>
              <span className="text-sm text-slate-200 font-medium truncate">
                {data.metadata.website.replace(/^https?:\/\//, '')}
              </span>
            </div>
          </a>}

          {data.metadata.twitter && <a href={`https://twitter.com/${data.metadata.twitter.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all group">
            <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400 group-hover:scale-110 transition-transform">
              <Twitter className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Twitter</span>
              <span className="text-sm text-slate-200 font-medium truncate">
                {data.metadata.twitter.startsWith('@') ? data.metadata.twitter : `@${data.metadata.twitter}`}
              </span>
            </div>
          </a>}

          {/* Balance Card */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><path d="M12 18V6" /></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Balance</span>
              <span className="text-sm text-slate-200 font-medium">{data.balance}</span>
            </div>
          </div>

          {/* Stake Pool Card */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all">
            <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M2 12h20" /><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" /></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Staked With</span>
              <span className="text-sm text-slate-200 font-medium">[{data.stakePool.ticker}] {data.stakePool.name}</span>
            </div>
          </div>

          {data.metadata.bio && <div className="col-span-1 sm:col-span-2 flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 mt-1">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 mb-1">Bio</span>
              <p className="text-sm text-slate-300 leading-relaxed">
                {data.metadata.bio}
              </p>
            </div>
          </div>}
        </motion.div>

        {/* Assets Section */}
        {data.assets.length > 0 && (
          <motion.div variants={item} className="mt-8">
            <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-purple"></span>
              Assets & Collectibles
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {data.assets.map((asset, i) => (
                <div key={i} className="group relative bg-black/40 rounded-xl overflow-hidden border border-white/5 hover:border-neon-purple/50 transition-all duration-300">
                  {asset.image ? (
                    <div className="aspect-square relative overflow-hidden">
                      <img src={asset.image} alt={asset.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  ) : (
                    <div className="aspect-square bg-slate-800/50 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-800 transition-colors">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
                      <span className="text-3xl font-bold text-white/10 group-hover:text-white/20 transition-colors">
                        {asset.name.substring(0, 2).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="p-3">
                    <p className="text-xs font-semibold text-slate-300 truncate mb-1" title={asset.name}>{asset.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">Qty: {asset.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  </motion.div>;
}