import { Youtube, MessageCircle } from "lucide-react";
import { SOCIALS } from "@/lib/social";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display text-xl tracking-wider">
          DRAE<span className="text-primary">YEX</span>
        </p>
        <p className="font-mono text-xs text-muted-foreground tracking-widest">
          © {new Date().getFullYear()} DRAEYEX // ALL RIGHTS RESERVED
        </p>
        <div className="flex items-center gap-5">
          <a
            href={SOCIALS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="font-mono text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5"
          >
            <Youtube className="w-4 h-4" /> YOUTUBE
          </a>
          <a
            href={SOCIALS.discord}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discord"
            className="font-mono text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4" /> DISCORD
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
