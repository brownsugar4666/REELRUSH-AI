import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-purple-500/30">
      <Navbar />
      <Hero />

      {/* Features Section (Placeholder for now) */}
      <section id="features" className="py-32 px-4 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 glow-text">Engineered for Velocity.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { title: "Trend Intelligence", desc: "Never guess what works. Our agents analyze viral hooks in real-time." },
              { title: "Hook Engineer", desc: "Crafting the first 3 seconds to ensure maximum retention and engagement." },
              { title: "Video Composer", desc: "Automated ffmpeg-powered assembly with music sync and captions." }
            ].map((feature, i) => (
              <div key={i} className="glass p-8 rounded-3xl group hover:border-white/20 transition-all duration-300 hover:bg-white/5">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
                  <div className="w-6 h-6 bg-current rounded-full" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
