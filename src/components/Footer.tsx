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
        <a
          href="https://discord.gg/w7qXzzvhzk"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors"
        >
          [DISCORD] →
        </a>
      </div>
    </footer>
  );
};

export default Footer;
