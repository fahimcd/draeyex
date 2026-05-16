import { useEffect, useMemo, useState } from "react";
import { Download, ExternalLink, Package, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";

interface Mod {
  id: string;
  name: string;
  modrinth_url: string | null;
  mc_version: string | null;
  category: string | null;
  sort_order: number;
}

interface Settings {
  download_url: string | null;
  mc_version: string | null;
  description: string | null;
}

const Modpack = () => {
  const [mods, setMods] = useState<Mod[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("ALL");

  useEffect(() => {
    document.title = "draeyexpvp+ Modpack // DRAEYEX";
    Promise.all([
      supabase.from("mods").select("*").order("sort_order", { ascending: true }),
      supabase.from("modpack_settings").select("*").eq("id", 1).maybeSingle(),
    ]).then(([m, s]) => {
      setMods((m.data as Mod[]) || []);
      setSettings((s.data as Settings) || null);
      setLoading(false);
    });
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    mods.forEach((m) => m.category && set.add(m.category));
    return ["ALL", ...Array.from(set).sort()];
  }, [mods]);

  const filtered = useMemo(() => {
    return mods.filter((m) => {
      const matchCat = cat === "ALL" || m.category === cat;
      const matchQ = !q || m.name.toLowerCase().includes(q.toLowerCase());
      return matchCat && matchQ;
    });
  }, [mods, q, cat]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20 grid-pattern">
        <div className="container">
          {/* Hero */}
          <div className="text-center mb-12">
            <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-4">// FABRIC · MINECRAFT PVP</p>
            <h1 className="font-display text-5xl md:text-7xl skew-text italic">
              DRAEYEX<span className="text-primary">PVP+</span>
            </h1>
            <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
              {settings?.description ||
                "DRAEYEX's personal Fabric PvP modpack — fully tuned for competitive Minecraft PvP."}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {settings?.download_url ? (
                <a
                  href={settings.download_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display tracking-widest px-6 py-3 rounded-sm hover:shadow-red transition-all"
                >
                  <Download className="w-4 h-4" />
                  DOWNLOAD MODPACK
                </a>
              ) : (
                <span className="font-mono text-xs tracking-widest text-muted-foreground border border-dashed border-border px-4 py-3 rounded-sm">
                  // DOWNLOAD LINK COMING SOON
                </span>
              )}
              {settings?.mc_version && (
                <span className="font-mono text-[11px] tracking-[0.25em] text-primary border border-primary/40 px-3 py-2 rounded-sm">
                  MC {settings.mc_version}
                </span>
              )}
              <span className="font-mono text-[11px] tracking-[0.25em] text-muted-foreground border border-border px-3 py-2 rounded-sm">
                {mods.length} MODS
              </span>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search mods..."
                className="w-full bg-card border border-border rounded-sm pl-10 pr-3 py-2.5 focus:border-primary outline-none text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`font-mono text-[11px] tracking-widest px-3 py-2 rounded-sm border transition-all ${
                    cat === c
                      ? "border-primary text-primary bg-primary/10"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* List */}
          {loading ? (
            <p className="text-center font-mono text-muted-foreground">// LOADING...</p>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-border rounded-sm">
              <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="font-mono text-sm text-muted-foreground tracking-widest">// NO MODS FOUND</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((mod) => {
                const Card = mod.modrinth_url ? "a" : "div";
                return (
                  <Card
                    key={mod.id}
                    {...(mod.modrinth_url
                      ? { href: mod.modrinth_url, target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group bg-card border border-border rounded-sm p-4 flex items-center gap-3 hover:border-primary hover:shadow-red transition-all"
                  >
                    <div className="w-10 h-10 flex-shrink-0 bg-secondary border border-border rounded-sm flex items-center justify-center">
                      <Package className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display tracking-wider text-sm truncate group-hover:text-primary transition-colors">
                        {mod.name}
                      </p>
                      <p className="font-mono text-[10px] tracking-widest text-muted-foreground truncate">
                        {mod.category || "MOD"}
                        {mod.mc_version ? ` · ${mod.mc_version}` : ""}
                      </p>
                    </div>
                    {mod.modrinth_url && (
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Modpack;
