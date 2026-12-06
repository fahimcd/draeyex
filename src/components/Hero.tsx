import { ArrowUpRight, MessageCircle, Package, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/draeyex-profile.jpg.asset.json";
import { SOCIALS } from "@/lib/social";

const Hero = () => {
  return (
    <section className="border-b border-border bg-background">
      <div className="container grid min-h-[calc(100svh-76px)] items-center gap-8 py-14 md:grid-cols-[1.05fr_0.95fr] md:gap-10 lg:gap-12 lg:py-16">
        <div className="max-w-2xl">
          <p className="border-l-2 border-primary pl-3 font-mono text-xs text-primary">
            MINECRAFT PVP CREATOR
          </p>
          <h1 className="mt-5 font-display text-6xl leading-none sm:text-7xl lg:text-8xl">
            DRAE<span className="text-primary">YEX</span>
          </h1>
          <p className="mt-5 font-mono text-sm text-muted-foreground sm:text-base">
            Minecraft PvP · Montages · Highlights
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-foreground/80">
            Official home of DRAEYEX. Watch the latest videos, join the community, and find my PvP texture packs.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-sm font-display">
              <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer">
                <Youtube />
                WATCH ON YOUTUBE
                <ArrowUpRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-sm font-display">
              <a href={SOCIALS.discord} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                JOIN DISCORD
              </a>
            </Button>
          </div>

          <a
            href="/texturepack"
            className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Package className="h-4 w-4" />
            Browse texture packs
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="aspect-square w-full max-w-[390px] border border-primary/40 bg-secondary p-1">
            <img
              src={profileImage.url}
              alt="DRAEYEX Minecraft profile"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
