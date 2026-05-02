import { Youtube, Bell, Play } from "lucide-react";
import { SOCIALS } from "@/lib/social";

const stats = [
  { label: "CONTENT", value: "PVP" },
  { label: "STYLE", value: "MONTAGE" },
  { label: "UPLOADS", value: "WEEKLY" },
  { label: "VIBE", value: "ELITE" },
];

const Channel = () => {
  return (
    <section id="channel" className="relative py-24 border-t border-border overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-40 pointer-events-none" />
      <div className="container relative">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-primary mb-3">// 00 — THE CHANNEL</p>
            <h2 className="font-display text-5xl md:text-7xl skew-text italic">
              WATCH ON <span className="text-primary">YOUTUBE</span>
            </h2>
          </div>
          <p className="font-mono text-sm text-muted-foreground max-w-xs">
            High-octane Minecraft PvP edits, raw gameplay & community madness.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 relative bg-card border border-border rounded-sm p-8 md:p-12 overflow-hidden group hover:border-primary transition-all">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-primary-foreground rounded-sm font-mono text-[10px] tracking-widest mb-6">
                <Youtube className="w-3.5 h-3.5" /> YOUTUBE CHANNEL
              </div>
              <h3 className="font-display text-4xl md:text-6xl tracking-wide mb-3">
                {SOCIALS.youtubeHandle}
              </h3>
              <p className="font-mono text-sm text-muted-foreground mb-8 max-w-md">
                Subscribe and hit the bell to never miss a drop. New PvP content every week.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SOCIALS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display tracking-widest text-sm px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:shadow-red transition-all"
                >
                  <Bell className="w-4 h-4" />
                  SUBSCRIBE
                </a>
                <a
                  href={SOCIALS.youtube + "/videos"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display tracking-widest text-sm px-6 py-3 bg-secondary border border-border text-foreground rounded-sm hover:border-primary transition-all"
                >
                  <Play className="w-4 h-4" />
                  WATCH VIDEOS
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-card border border-border rounded-sm p-5 hover:border-primary hover:shadow-red transition-all flex flex-col justify-between min-h-[140px]"
              >
                <p className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground">// {s.label}</p>
                <p className="font-display text-3xl text-primary skew-text italic">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Channel;
