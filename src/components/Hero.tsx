const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

      <div className="container relative z-10 text-center px-4">
        <h1 className="font-display leading-[0.9] text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] animate-fade-up">
          <span className="block skew-text italic">UNLEASH</span>
          <span className="block skew-text italic text-primary mt-2">THE BEAST.</span>
        </h1>

        <p className="mt-10 font-mono text-xs sm:text-sm tracking-[0.3em] text-muted-foreground animate-fade-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
          // ADVANCED MINECRAFT PVP PORTAL
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
          <a
            href="#servers"
            className="font-display tracking-widest text-sm px-8 py-4 bg-foreground text-background rounded-sm hover:bg-primary hover:text-primary-foreground transition-all hover:shadow-red min-w-[200px]"
          >
            LIVE SERVERS
          </a>
          <a
            href="https://discord.gg/w7qXzzvhzk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display tracking-widest text-sm px-8 py-4 bg-card border border-border text-foreground rounded-sm hover:border-primary transition-all min-w-[200px]"
          >
            JOIN SQUAD
          </a>
        </div>
      </div>

      {/* Loading text top corner */}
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
