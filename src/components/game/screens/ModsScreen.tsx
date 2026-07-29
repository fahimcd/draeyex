import { useEffect, useMemo, useState } from "react";
import MenuButton from "../MenuButton";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink, Search, Package } from "lucide-react";

interface Mod {
  id: string;
  name: string;
  modrinth_url: string | null;
  mc_version: string | null;
  category: string | null;
  description: string | null;
  author: string | null;
  icon_url: string | null;
  discord_url: string | null;
  issues_url: string | null;
  license: string | null;
  is_client: boolean;
  sort_order: number;
}

const ModsScreen = ({ back }: { back: () => void }) => {
  const [mods, setMods] = useState<Mod[]>([]);
  const [selected, setSelected] = useState<Mod | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    supabase
      .from("mods")
      .select("*")
      .order("sort_order", { ascending: true })
      .then(({ data }) => {
        const list = (data as Mod[]) || [];
        setMods(list);
        setSelected(list[0] ?? null);
      });
  }, []);

  const filtered = useMemo(
    () =>
      mods.filter(
        (m) =>
          m.name.toLowerCase().includes(q.toLowerCase()) ||
          (m.category || "").toLowerCase().includes(q.toLowerCase())
      ),
    [mods, q]
  );

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-pixel text-white text-xl">Mods ({mods.length})</h2>
        <span className="font-pixel-body text-white/60 text-lg">draeyexpvp+</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[60vh]">
        {/* Left: list */}
        <div className="mc-panel flex flex-col overflow-hidden">
          <div className="p-2 border-b-2 border-black flex items-center gap-2 bg-black/40">
            <Search className="w-4 h-4 text-white/60" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search mods..."
              className="bg-transparent outline-none flex-1 font-pixel-body text-lg text-white placeholder:text-white/40"
            />
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filtered.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelected(m)}
                className={`mc-list-row w-full text-left flex items-center gap-2 ${
                  selected?.id === m.id ? "selected" : ""
                }`}
              >
                <div className="w-8 h-8 flex-shrink-0 bg-black/40 border border-black flex items-center justify-center overflow-hidden">
                  {m.icon_url ? (
                    <img src={m.icon_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <Package className="w-4 h-4 text-white/40" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate leading-tight">{m.name}</div>
                  <div className="font-pixel text-[8px] text-white/50">
                    {m.category || "MOD"} · {m.mc_version || "1.21"}
                  </div>
                </div>
                {m.is_client && (
                  <span className="font-pixel text-[7px] text-emerald-400 border border-emerald-500/50 px-1 py-0.5">
                    CLIENT
                  </span>
                )}
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="font-pixel-body text-white/50 text-lg text-center py-6">No mods found.</p>
            )}
          </div>
        </div>

        {/* Right: detail */}
        <div className="mc-panel p-5 overflow-y-auto">
          {selected ? (
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-black/40 border-2 border-black flex items-center justify-center overflow-hidden flex-shrink-0">
                  {selected.icon_url ? (
                    <img src={selected.icon_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <Package className="w-8 h-8 text-white/40" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-pixel text-white text-base">{selected.name}</h3>
                  <p className="font-pixel-body text-white/70 text-lg">
                    v{selected.mc_version || "1.0"} by {selected.author || "Unknown"}
                  </p>
                  <p className="font-pixel text-[8px] text-white/50 mt-1">
                    {selected.license || "ARR"} · {selected.category || "Uncategorized"}
                  </p>
                </div>
              </div>

              <p className="font-pixel-body text-white/90 text-lg leading-snug">
                {selected.description ||
                  "This mod is part of the draeyexpvp+ modpack. Optimized for competitive PvP play."}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2">
                {selected.modrinth_url && (
                  <a href={selected.modrinth_url} target="_blank" rel="noreferrer">
                    <MenuButton>
                      <ExternalLink className="w-3 h-3 mr-1" /> Website
                    </MenuButton>
                  </a>
                )}
                {selected.issues_url && (
                  <a href={selected.issues_url} target="_blank" rel="noreferrer">
                    <MenuButton>Issues</MenuButton>
                  </a>
                )}
                {selected.discord_url && (
                  <a href={selected.discord_url} target="_blank" rel="noreferrer">
                    <MenuButton>Discord</MenuButton>
                  </a>
                )}
                <MenuButton disabled>License</MenuButton>
              </div>
            </div>
          ) : (
            <p className="font-pixel-body text-white/50 text-lg">Select a mod to view details.</p>
          )}
        </div>
      </div>

      <div className="mt-4 max-w-xs mx-auto">
        <MenuButton onClick={back}>Done</MenuButton>
      </div>
    </div>
  );
};

export default ModsScreen;
