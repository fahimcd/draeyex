import { useEffect, useState } from "react";
import MenuButton from "../MenuButton";
import { supabase } from "@/integrations/supabase/client";
import { Package, ChevronRight, ChevronLeft } from "lucide-react";
import { isExternalPackUrl } from "@/lib/externalPackUrl";

interface Pack {
  id: string;
  title: string;
  description: string | null;
  mc_version: string | null;
  resolution: string | null;
  image_url: string | null;
  file_url: string | null;
  is_selected: boolean;
}

const DEFAULT_PACK: Pack = {
  id: "default",
  title: "Default",
  description: "The default look of Minecraft.",
  mc_version: null,
  resolution: "16x",
  image_url: null,
  file_url: "",
  is_selected: false,
};

const PacksScreen = ({ back }: { back: () => void }) => {
  const [packs, setPacks] = useState<Pack[]>([]);

  useEffect(() => {
    supabase
      .from("public_texture_packs")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => setPacks((data as Pack[]) || []));
  }, []);

  const selected = packs.filter((p) => p.is_selected);
  const available = [DEFAULT_PACK, ...packs.filter((p) => !p.is_selected)];

  const Card = ({ p, side }: { p: Pack; side: "left" | "right" }) => {
    const previewUrl = typeof p.image_url === "string" && isExternalPackUrl(p.image_url) ? p.image_url : null;
    const downloadUrl = typeof p.file_url === "string" && isExternalPackUrl(p.file_url) ? p.file_url : null;

    return (
      <div className="mc-panel p-2 flex gap-2 items-center group">
        <div className="w-14 h-14 bg-black/40 border-2 border-black flex-shrink-0 flex items-center justify-center overflow-hidden">
          {previewUrl ? (
            <img src={previewUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <Package className="w-6 h-6 text-white/40" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-pixel text-white text-[10px] truncate">{p.title}</div>
          <div className="font-pixel-body text-white/70 text-base truncate">
            {p.resolution || "—"} · {p.mc_version || "any"}
          </div>
          <div className="font-pixel-body text-white/50 text-sm truncate">
            {p.description || "Texture pack"}
          </div>
        </div>
        {downloadUrl && (
          <a
            href={downloadUrl}
            target="_blank"
            rel="noreferrer"
            className="mc-btn"
            style={{ width: "auto", padding: "6px 8px", minHeight: 0 }}
          >
            {side === "right" ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
          </a>
        )}
      </div>
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <h2 className="font-pixel text-white text-xl text-center mb-4">Resource Packs</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="font-pixel text-white/80 text-xs mb-2 text-center">Available</p>
          <div className="mc-panel p-2 h-[55vh] overflow-y-auto space-y-2">
            {available.map((p) => (
              <Card key={p.id} p={p} side="left" />
            ))}
          </div>
        </div>
        <div>
          <p className="font-pixel text-white/80 text-xs mb-2 text-center">Selected</p>
          <div className="mc-panel p-2 h-[55vh] overflow-y-auto space-y-2">
            {selected.length === 0 && (
              <p className="font-pixel-body text-white/50 text-lg text-center pt-6">
                No pack selected. Download one to use.
              </p>
            )}
            {selected.map((p) => (
              <Card key={p.id} p={p} side="right" />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 max-w-xs mx-auto">
        <MenuButton onClick={back}>Done</MenuButton>
      </div>
    </div>
  );
};

export default PacksScreen;
