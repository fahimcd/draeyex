import { useEffect, useState } from "react";
import { Download, ExternalLink, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { isExternalPackUrl } from "@/lib/externalPackUrl";

interface Pack {
  id: string;
  title: string;
  description: string | null;
  mc_version: string | null;
  resolution: string | null;
  image_url: string | null;
  file_url: string | null;
}

const TexturePack = () => {
  const [packs, setPacks] = useState<Pack[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    document.title = "Texture Packs // DRAEYEX";
    let active = true;
    supabase
      .from("public_texture_packs")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        setPacks((data as Pack[]) || []);
        setLoadError(Boolean(error));
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container min-h-[calc(100svh-76px)] py-16 sm:py-20">
        <div className="mb-10 max-w-2xl border-b border-border pb-8">
          <p className="font-mono text-xs text-primary">DRAEYEX / DOWNLOADS</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">
            TEXTURE <span className="text-primary">PACKS</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            PvP packs from DRAEYEX.
          </p>
        </div>

        {loading ? (
          <p className="font-mono text-sm text-muted-foreground">Loading texture packs…</p>
        ) : loadError ? (
          <p role="alert" className="font-mono text-sm text-destructive">Could not load texture packs.</p>
        ) : packs.length === 0 ? (
          <div className="border border-dashed border-border py-16 text-center">
            <Package className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
            <p className="font-mono text-sm text-muted-foreground">No texture packs available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {packs.map((pack) => {
              const downloadUrl = typeof pack.file_url === "string" && isExternalPackUrl(pack.file_url)
                ? pack.file_url
                : null;
              const previewUrl = typeof pack.image_url === "string" && isExternalPackUrl(pack.image_url)
                ? pack.image_url
                : null;

              return (
                <article key={pack.id} className="overflow-hidden border border-border bg-card">
                  <div className="grid min-h-44 grid-cols-1 sm:grid-cols-[180px_1fr]">
                    <div className="flex aspect-[16/9] items-center justify-center overflow-hidden bg-secondary sm:aspect-auto">
                      {previewUrl ? (
                        <img src={previewUrl} alt={`${pack.title} preview`} loading="lazy" className="h-full w-full object-cover" />
                      ) : (
                        <Package className="h-10 w-10 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex min-w-0 flex-col p-5">
                      <div className="flex flex-wrap gap-2 font-mono text-[11px] text-muted-foreground">
                        {pack.resolution && <span>{pack.resolution}</span>}
                        {pack.resolution && pack.mc_version && <span aria-hidden="true">·</span>}
                        {pack.mc_version && <span>Minecraft {pack.mc_version}</span>}
                      </div>
                      <h2 className="mt-3 font-display text-xl">{pack.title}</h2>
                      {pack.description && (
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{pack.description}</p>
                      )}
                      <div className="mt-auto pt-5">
                        {downloadUrl ? (
                          <Button asChild size="sm" className="rounded-sm font-display">
                            <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
                              <Download />
                              DOWNLOAD PACK
                              <ExternalLink />
                            </a>
                          </Button>
                        ) : (
                          <p className="font-mono text-xs text-muted-foreground">Download link unavailable.</p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default TexturePack;
