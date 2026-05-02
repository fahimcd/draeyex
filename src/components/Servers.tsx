import { useState } from "react";
import { Copy, Check } from "lucide-react";

const servers = [
  { ip: "hypixel.net", players: 21836, status: "active" },
  { ip: "go.minepeak.org", players: 3226, status: "active" },
  { ip: "go.mineberry.org", players: 5899, status: "active" },
  { ip: "play.applemc.fun", players: 2302, status: "active" },
  { ip: "top.hylexmc.net", players: 1099, status: "active" },
  { ip: "play.minemalia.com", players: 787, status: "active" },
  { ip: "lunar.gg", players: 0, status: "active" },
  { ip: "plumsmp.net", players: 0, status: "offline" },
];

const Servers = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (ip: string) => {
    navigator.clipboard.writeText(ip);
    setCopied(ip);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="servers" className="relative py-24 border-t border-border bg-card/30">
      <div className="container">
        <div className="text-center mb-14">
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-3">// 02 — REAL-TIME</p>
          <h2 className="font-display text-5xl md:text-7xl skew-text italic">
            LIVE SERVER <span className="text-primary">STATUS</span>
          </h2>
          <p className="font-mono text-sm text-muted-foreground mt-4">
            Real-time PvP server stats — updated continuously
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {servers.map((server) => {
            const isActive = server.status === "active";
            return (
              <div
                key={server.ip}
                className="group bg-background border border-border p-5 rounded-sm hover:border-primary transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="relative flex w-2 h-2">
                      {isActive && <span className="absolute inset-0 rounded-full bg-[hsl(var(--success))] animate-ping opacity-75" />}
                      <span className={`relative rounded-full w-2 h-2 ${isActive ? 'bg-[hsl(var(--success))]' : 'bg-muted-foreground'}`} />
                    </span>
                    <span className={`font-mono text-[10px] tracking-widest uppercase ${isActive ? 'text-[hsl(var(--success))]' : 'text-muted-foreground'}`}>
                      {server.status}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">MC</span>
                </div>

                <h3 className="font-display text-xl tracking-wide mb-3 truncate">{server.ip}</h3>

                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] text-muted-foreground tracking-widest">PLAYERS</p>
                    <p className="font-display text-2xl text-primary">
                      {server.players.toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleCopy(server.ip)}
                    className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest px-3 py-2 bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors rounded-sm"
                  >
                    {copied === server.ip ? (
                      <><Check className="w-3 h-3" /> COPIED</>
                    ) : (
                      <><Copy className="w-3 h-3" /> COPY IP</>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Servers;
