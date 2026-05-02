import { Youtube, MessageCircle } from "lucide-react";
import { SOCIALS } from "@/lib/social";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

      <div className="container relative z-10 text-center px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 border border-primary/30 bg-primary/10 rounded-full font-mono text-[11px] tracking-[0.25em] text-primary animate-fade-up">
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
            <span className="relative rounded-full w-2 h-2 bg-primary" />
          </span>
          LIVE ON YOUTUBE — {SOCIALS.youtubeHandle}
        </div>

        <h1 className="font-display leading-[0.9] text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] animate-fade-up">
          <span className="block skew-text italic">UNLEASH</span>
          <span className="block skew-text italic text-primary mt-2">THE BEAST.</span>
        </h1>

        <p className="mt-10 font-mono text-xs sm:text-sm tracking-[0.3em] text-muted-foreground animate-fade-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
          // MINECRAFT PVP · MONTAGES · HIGHLIGHTS
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
          <a
            href={SOCIALS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 font-display tracking-widest text-sm px-8 py-4 bg-primary text-primary-foreground rounded-sm hover:shadow-red transition-all min-w-[220px]"
          >
            <Youtube className="w-5 h-5" />
            SUBSCRIBE
          </a>
          <a
            href={SOCIALS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 font-display tracking-widest text-sm px-8 py-4 bg-card border border-border text-foreground rounded-sm hover:border-primary transition-all min-w-[220px]"
          >
            <MessageCircle className="w-5 h-5" />
            JOIN DISCORD
          </a>
        </div>
      </div>

      <div className="absolute top-20 left-6 font-mono text-xs text-muted-foreground/40 tracking-widest hidden md:block">
        [SYSTEM] WORLD LOADED
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-xs text-muted-foreground/40 tracking-widest hidden md:block">
        v2.4.0 // ONLINE
      </div>
    </section>
  );
};

export default Hero;
