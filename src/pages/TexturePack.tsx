import { useEffect, useState } from "react";
import { Download, Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";

interface Pack {
  id: string;
  title: string;
  description: string | null;
  mc_version: string | null;
  resolution: string | null;
  image_url: string | null;
  file_url: string;
  downloads: number;
}

const TexturePack = () => {
  const [packs, setPacks] = useState<Pack[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Texture Packs // DRAEYEX";
    supabase
      .from("texture_packs")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setPacks((data as Pack[]) || []);
        setLoading(false);
      });
  }, []);

  const handleDownload = async (pack: Pack) => {
    await supabase
      .from("texture_packs")
      .update({ downloads: pack.downloads + 1 })
      .eq("id", pack.id);
    window.open(pack.file_url, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20 grid-pattern">
        <div className="container">
          <div className="text-center mb-16">
            <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-4">// PVP ARSENAL</p>
            <h1 className="font-display text-5xl md:text-7xl skew-text italic">
              TEXTURE <span className="text-primary">PACKS</span>
            </h1>
            <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
              Hand-crafted PvP packs used in DRAEYEX montages. Drop into your resource packs folder and dominate.
            </p>
          </div>

          {loading ? (
            <p className="text-center font-mono text-muted-foreground">// LOADING...</p>
          ) : packs.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-border rounded-sm">
              <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="font-mono text-sm text-muted-foreground tracking-widest">
                // NO PACKS UPLOADED YET
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packs.map((pack) => (
                <div
                  key={pack.id}
                  className="group bg-card border border-border rounded-sm overflow-hidden hover:border-primary transition-all"
                >
                  <div className="aspect-video bg-secondary overflow-hidden relative">
                    {pack.image_url ? (
                      <img
                        src={pack.image_url}
                        alt={pack.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 flex gap-1.5">
                      {pack.resolution && (
                        <span className="bg-background/80 backdrop-blur px-2 py-1 font-mono text-[10px] tracking-widest text-primary border border-primary/30 rounded-sm">
                          {pack.resolution}
                        </span>
                      )}
                      {pack.mc_version && (
                        <span className="bg-background/80 backdrop-blur px-2 py-1 font-mono text-[10px] tracking-widest border border-border rounded-sm">
                          {pack.mc_version}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl tracking-wider mb-2">{pack.title}</h3>
                    {pack.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{pack.description}</p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-muted-foreground tracking-widest">
                        {pack.downloads} DLs
                      </span>
                      <button
                        onClick={() => handleDownload(pack)}
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display tracking-widest text-xs px-4 py-2 rounded-sm hover:shadow-red transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        DOWNLOAD
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TexturePack;
