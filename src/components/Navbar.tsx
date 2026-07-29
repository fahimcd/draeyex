import { Youtube } from "lucide-react";
import { SOCIALS } from "@/lib/social";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
      <nav className="container flex items-center justify-between h-16">
        <a href="#" className="font-display text-2xl tracking-wider">
          DRAE<span className="text-primary">YEX</span>
        </a>
        <div className="hidden md:flex items-center gap-8 font-display text-sm tracking-widest">
          <a href="/#channel" className="hover:text-primary transition-colors">CHANNEL</a>
          <a href="/#legends" className="hover:text-primary transition-colors">LEGENDS</a>
          <a href="/#servers" className="hover:text-primary transition-colors">SERVERS</a>
          <a href="/texturepack" className="hover:text-primary transition-colors">PACKS</a>
          <a href="/draeyexpvp+" className="hover:text-primary transition-colors">MODPACK</a>
          <a href="/draeyexgame" className="hover:text-primary transition-colors">GAME</a>
          <a href={SOCIALS.discord} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">DISCORD</a>
        </div>
        <a
          href={SOCIALS.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display tracking-widest text-sm px-5 py-2.5 rounded-sm hover:shadow-red transition-all"
        >
          <Youtube className="w-4 h-4" />
          SUBSCRIBE
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
