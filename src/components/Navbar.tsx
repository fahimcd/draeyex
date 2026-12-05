import { MessageCircle, Package, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/draeyex-profile.jpg.asset.json";
import { SOCIALS } from "@/lib/social";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav className="container flex h-[76px] items-center justify-between gap-3">
        <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="DRAEYEX home">
          <img
            src={profileImage.url}
            alt=""
            className="h-10 w-10 border border-primary/40 object-cover"
          />
          <span className="font-display text-xl">
            DRAE<span className="text-primary">YEX</span>
          </span>
        </a>
        <div className="flex items-center gap-2 sm:gap-5">
          <a
            href="/texturepack"
            className="inline-flex items-center gap-2 whitespace-nowrap font-display text-xs text-foreground transition-colors hover:text-primary sm:text-sm"
          >
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">TEXTURE PACKS</span>
            <span className="sm:hidden">PACKS</span>
          </a>
          <Button asChild size="icon" variant="outline" className="h-9 w-9 rounded-sm">
            <a href={SOCIALS.discord} target="_blank" rel="noopener noreferrer" aria-label="Join DRAEYEX on Discord" title="Discord">
              <MessageCircle />
            </a>
          </Button>
          <Button asChild size="sm" className="h-9 rounded-sm px-3 font-display">
            <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" aria-label="Visit DRAEYEX on YouTube">
              <Youtube />
              <span className="hidden sm:inline">YOUTUBE</span>
            </a>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
