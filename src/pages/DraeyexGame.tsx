import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { defaultGameSettings, type GameSettings } from "@/lib/gameDefaults";
import MainMenu from "@/components/game/screens/MainMenu";
import ModsScreen from "@/components/game/screens/ModsScreen";
import PacksScreen from "@/components/game/screens/PacksScreen";
import {
  VideoSettingsScreen,
  MouseSettingsScreen,
  SoundScreen,
  ChatScreen,
  AccessibilityScreen,
  ControlsScreen,
  StatisticsScreen,
  CreditsScreen,
} from "@/components/game/screens/SettingsScreens";

export type Screen =
  | "main"
  | "mods"
  | "packs"
  | "video"
  | "mouse"
  | "sound"
  | "chat"
  | "accessibility"
  | "controls"
  | "statistics"
  | "credits";

const DraeyexGame = () => {
  const nav = useNavigate();
  const [screen, setScreen] = useState<Screen>("main");
  const [settings, setSettings] = useState<GameSettings>(defaultGameSettings);

  useEffect(() => {
    document.title = "Game Menu // DRAEYEX";
    supabase
      .from("game_settings")
      .select("data")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        if (data?.data && Object.keys(data.data as object).length > 0) {
          setSettings({ ...defaultGameSettings, ...(data.data as Partial<GameSettings>) });
        }
      });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (screen === "main") nav("/");
        else setScreen("main");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, nav]);

  const back = () => setScreen("main");

  return (
    <div className="fixed inset-0 mc-dirt-bg overflow-y-auto">
      <div className="min-h-full mc-overlay flex items-start md:items-center justify-center p-4 md:p-8">
        <div className="w-full py-8">
          {screen === "main" && <MainMenu go={setScreen} onQuit={() => nav("/")} />}
          {screen === "mods" && <ModsScreen back={back} />}
          {screen === "packs" && <PacksScreen back={back} />}
          {screen === "video" && <VideoSettingsScreen s={settings} back={back} />}
          {screen === "mouse" && <MouseSettingsScreen s={settings} back={back} />}
          {screen === "sound" && <SoundScreen s={settings} back={back} />}
          {screen === "chat" && <ChatScreen s={settings} back={back} />}
          {screen === "accessibility" && <AccessibilityScreen s={settings} back={back} />}
          {screen === "controls" && <ControlsScreen s={settings} back={back} />}
          {screen === "statistics" && <StatisticsScreen back={back} />}
          {screen === "credits" && <CreditsScreen s={settings} back={back} />}
        </div>
      </div>
    </div>
  );
};

export default DraeyexGame;
