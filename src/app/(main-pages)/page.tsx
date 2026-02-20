"use client";

export default function Home({}) {
  return (
    <div className="relative min-h-screen w-full bg-[#09090b] text-white overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-zinc-800">
      {/* Grid Background - The signature look of UI Registries */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Subtle Top Light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-white/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="z-10 flex flex-col gap-y-3 items-center text-center max-w-3xl px-6">
        {/* Logo Area */}
        <div className="mb-6 relative group cursor-default">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">
            landix<span className="text-zinc-500">.</span>art
          </h1>
          {/* A subtle "code" hint */}
          <span className="absolute -right-6 -top-2 text-xs font-mono text-zinc-600 opacity-50">
            v2.0
          </span>
        </div>

        <div className="space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm text-xs text-zinc-400 font-mono mb-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span>Template Store Deprecated</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-medium text-zinc-200 tracking-tight">
            Refining the Primitives.
          </h2>

          <p className="text-zinc-400 text-lg max-w-lg mx-auto leading-relaxed">
            We are dismantling the old structure to build a new foundation.
            High-fidelity architecture for your next masterpiece is currently{" "}
            <span className="text-white font-mono">compiling...</span>
          </p>
        </div>

        {/* Loading UI - "Installing/Compiling" Vibe */}
        <div className="w-full max-w-xs space-y-3 font-mono text-xs">
          <div className="flex justify-between text-zinc-500">
            <span>Building Assets</span>
            <span className="animate-pulse text-zinc-300">10%</span>
          </div>

          {/* Styled Progress Bar */}
          <div className="relative h-1 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
            <div className="absolute top-0 left-0 h-full bg-white w-1/10 animate-pulse"></div>
          </div>

          <div className="flex justify-start gap-4 text-[10px] text-zinc-600 uppercase tracking-widest pt-2">
            <span>React</span>
            <span>Tailwind</span>
            <span>Motion</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 font-mono text-[10px] text-zinc-700 uppercase tracking-widest">
        Constructing...
      </div>

      {/* Tailwind Config Extension (Add this to your CSS or tailwind config if needed) */}
      <style jsx>{`
        @keyframes progress {
          0% {
            left: -50%;
            width: 20%;
          }
          50% {
            width: 60%;
          }
          100% {
            left: 100%;
            width: 20%;
          }
        }
      `}</style>
    </div>
  );
}
