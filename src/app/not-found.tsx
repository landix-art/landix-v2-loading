'use client'
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full bg-[#09090b] text-white overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-zinc-800">
      
      {/* Background Grid - Consistent with the loading UI */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Subtle Top Light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-125 h-50 bg-white/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="z-10 flex flex-col items-center text-center max-w-2xl px-6">
        
        {/* Error Code Block */}
        <div className="mb-8 w-full max-w-sm p-6 border border-zinc-800 bg-zinc-900/50 rounded-lg backdrop-blur-sm">
            <div className="flex justify-between items-center text-xs font-mono text-zinc-500 mb-4">
                <span>ERROR_LOG</span>
                <span>UTC+0</span>
            </div>
            <h1 className="font-mono text-7xl md:text-8xl font-bold tracking-tighter text-zinc-300">
                4<span className="text-zinc-600 animate-pulse">0</span>4
                <span className="animate-blink">_</span>
            </h1>
        </div>

        {/* Descriptive Text - Technical & Professional */}
        <h2 className="text-2xl md:text-3xl font-medium text-zinc-200 tracking-tight mb-4">
            Path Not Found
        </h2>
        <p className="text-zinc-400 text-lg max-w-lg mx-auto leading-relaxed mb-10">
            The resource you requested could not be located in the registry. It might have been archived, moved, or the path is incorrect.
        </p>

        {/* Call to Action Button */}
        <Link 
            href="/" 
            className="group inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-medium text-zinc-300 border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm transition-all duration-300 hover:bg-zinc-800/60 hover:border-zinc-700 focus:ring-2 focus:ring-zinc-600 focus:outline-none"
        >
            <span>Return to Root</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>

      {/* Footer Status */}
      <div className="absolute bottom-6 font-mono text-xs text-zinc-700 uppercase tracking-widest">
        [STATUS: 404_NOT_FOUND]
      </div>

      {/* Keyframes for the blinking cursor animation */}
      <style jsx>{`
        @keyframes blink {
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>
    </div>
  );
}
