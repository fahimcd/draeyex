const legends = [
  { name: "Dream", skin: "Dream" },
  { name: "MrBeast", skin: "MrBeast" },
  { name: "Technoblade", skin: "Technoblade" },
  { name: "ClownPierce", skin: "ClownPierce" },
  { name: "ParrotX2", skin: "Parrot" },
  { name: "Minemanner", skin: "minemanner" },
  { name: "SenpaiSpider", skin: "SenpaiSpider" },
  { name: "1psd1", skin: "1psd1" },
  { name: "Yessmartypie", skin: "yessmartypie" },
  { name: "NizGamer", skin: "NizGamer" },
];

const Legends = () => {
  return (
    <section id="legends" className="relative py-24 border-t border-border">
      <div className="container">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-primary mb-3">// 01 — ICONS</p>
            <h2 className="font-display text-5xl md:text-7xl skew-text italic">
              HALL OF <span className="text-primary">LEGENDS</span>
            </h2>
          </div>
          <p className="font-mono text-sm text-muted-foreground max-w-xs">
            The strongest PvPers to ever touch the dirt blocks.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {legends.map((legend, i) => (
            <div
              key={legend.name}
              className="group relative bg-card border border-border p-6 rounded-sm hover:border-primary transition-all hover:-translate-y-1 hover:shadow-red"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="absolute top-2 right-2 font-mono text-[10px] text-muted-foreground/50">
                #{String(i + 1).padStart(2, '0')}
              </div>
              <div className="aspect-square bg-secondary rounded-sm overflow-hidden mb-3 grid-pattern">
                <img
                  src={`https://mc-heads.net/avatar/${legend.skin}/200`}
                  alt={`${legend.name} Minecraft skin`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
              <h3 className="font-display text-lg tracking-wide text-center group-hover:text-primary transition-colors">
                {legend.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Legends;
