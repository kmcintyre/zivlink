import ZivScene from "./components/ZivScene";

export default function Home() {
  return (
    <main className="relative w-full h-screen bg-black overflow-hidden">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <ZivScene />
      </div>

      {/* HTML Overlay */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10 pointer-events-none">
        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 tracking-widest drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
          ZIVLINK
        </h1>
        <p className="text-center text-cyan-200 mt-2 text-sm tracking-[0.5em] opacity-80">
          IMMERSIVE LINKS
        </p>
      </div>
      
      {/* Footer/Instructions Overlay */}
      <div className="absolute bottom-8 w-full text-center z-10 pointer-events-none">
        <p className="text-white/30 text-xs uppercase tracking-widest">
          Hover to interact • Click to visit
        </p>
      </div>
    </main>
  );
}
