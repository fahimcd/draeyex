import MenuButton from "../MenuButton";
import type { Screen } from "@/pages/DraeyexGame";

const items: { label: string; screen: Screen }[] = [
  { label: "Mods", screen: "mods" },
  { label: "Resource Packs", screen: "packs" },
  { label: "Video Settings", screen: "video" },
  { label: "Mouse Settings", screen: "mouse" },
  { label: "Music & Sounds", screen: "sound" },
  { label: "Controls", screen: "controls" },
  { label: "Chat Settings", screen: "chat" },
  { label: "Accessibility", screen: "accessibility" },
  { label: "Statistics", screen: "statistics" },
  { label: "Credits", screen: "credits" },
];

const MainMenu = ({ go, onQuit }: { go: (s: Screen) => void; onQuit: () => void }) => (
  <div className="flex flex-col items-center gap-6">
    <h1 className="font-pixel text-white text-2xl md:text-4xl text-center drop-shadow-[3px_3px_0_rgba(0,0,0,0.7)] mt-2">
      DRAE<span className="text-red-500">YEX</span> // Game Menu
    </h1>
    <p className="font-pixel-body text-white/70 text-lg -mt-2">Paused</p>

    <div className="w-full max-w-md grid grid-cols-2 gap-2">
      {items.map((it) => (
        <MenuButton key={it.screen} onClick={() => go(it.screen)}>
          {it.label}
        </MenuButton>
      ))}
    </div>

    <div className="w-full max-w-md">
      <MenuButton variant="danger" onClick={onQuit}>
        Back to Website
      </MenuButton>
    </div>
  </div>
);

export default MainMenu;
