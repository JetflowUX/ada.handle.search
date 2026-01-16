import React from 'react';
import { HandleSearchDashboard } from './components/HandleSearchDashboard';
export function App() {
  return <main className="min-h-screen w-full relative overflow-x-hidden bg-[#0f172a]">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/30 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] bg-purple-900/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[150px]" />

        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <HandleSearchDashboard />
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-slate-600 text-sm">
        <p>© 2024 ADA Handle Visualizer. Built for the Cardano Community.</p>
      </footer>
    </main>;
}