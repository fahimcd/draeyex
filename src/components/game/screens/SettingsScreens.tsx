import { useState } from "react";
import MenuButton from "../MenuButton";
import { SettingRow, Toggle, Stepper, Slider } from "../SettingRow";
import type { GameSettings } from "@/lib/gameDefaults";

type Props = { s: GameSettings; back: () => void };

const Panel = ({ title, back, children }: { title: string; back: () => void; children: React.ReactNode }) => (
  <div className="w-full max-w-3xl mx-auto">
    <h2 className="font-pixel text-white text-xl text-center mb-4">{title}</h2>
    <div className="mc-panel p-6 space-y-1 max-h-[62vh] overflow-y-auto">{children}</div>
    <div className="mt-4 max-w-xs mx-auto">
      <MenuButton onClick={back}>Done</MenuButton>
    </div>
  </div>
);

export const VideoSettingsScreen = ({ s, back }: Props) => {
  const tabs = ["General", "Quality", "Animations", "Particles", "Details", "Performance"] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]>("General");
  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="font-pixel text-white text-xl text-center mb-4">Video Settings</h2>
      <div className="flex flex-wrap gap-1 justify-center mb-0 relative z-10">
        {tabs.map((t) => (
          <button key={t} className={`mc-tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="mc-panel p-6 space-y-1 max-h-[54vh] overflow-y-auto">
        {tab === "General" && (
          <>
            <SettingRow label="Graphics"><Stepper value={s.video.graphics} /></SettingRow>
            <SettingRow label="Render Distance"><Stepper value={s.video.renderDistance} suffix=" chunks" /></SettingRow>
            <SettingRow label="Simulation Distance"><Stepper value={s.video.simulationDistance} suffix=" chunks" /></SettingRow>
            <SettingRow label="Max Framerate"><Stepper value={s.video.maxFramerate} suffix=" fps" /></SettingRow>
            <SettingRow label="V-Sync"><Toggle value={s.video.vsync} /></SettingRow>
            <SettingRow label="View Bobbing"><Toggle value={s.video.view_bobbing} /></SettingRow>
            <SettingRow label="GUI Scale"><Stepper value={s.video.gui_scale} suffix="x" /></SettingRow>
            <SettingRow label="Fullscreen"><Toggle value={s.video.fullscreen} /></SettingRow>
            <SettingRow label="FOV"><Slider value={s.video.fov} max={110} /></SettingRow>
            <SettingRow label="Brightness"><Slider value={s.video.brightness} /></SettingRow>
            <SettingRow label="Clouds"><Stepper value={s.video.clouds} /></SettingRow>
            <SettingRow label="Entity Shadows"><Toggle value={s.video.entity_shadows} /></SettingRow>
            <SettingRow label="Entity Distance"><Slider value={s.video.entity_distance} max={500} /></SettingRow>
            <SettingRow label="Biome Blend"><Stepper value={`${s.video.biome_blend}x${s.video.biome_blend}`} /></SettingRow>
          </>
        )}
        {tab === "Quality" && (
          <>
            <SettingRow label="Smooth Lighting"><Toggle value={s.quality.smooth_lighting} /></SettingRow>
            <SettingRow label="Mipmap Levels"><Stepper value={s.quality.mipmaps} /></SettingRow>
            <SettingRow label="Render Regions"><Toggle value={s.quality.render_regions} /></SettingRow>
            <SettingRow label="Dynamic Lights"><Stepper value={s.quality.dynamic_lights} /></SettingRow>
            <SettingRow label="Animate Only Visible"><Toggle value={s.quality.animate_only_visible} /></SettingRow>
            <SettingRow label="Use Persistent Mapping"><Toggle value={s.quality.use_persistent_mapping} /></SettingRow>
          </>
        )}
        {tab === "Animations" && (
          <>
            <SettingRow label="All Animations"><Toggle value={s.animations.all_animations} /></SettingRow>
            <SettingRow label="Water"><Toggle value={s.animations.water} /></SettingRow>
            <SettingRow label="Lava"><Toggle value={s.animations.lava} /></SettingRow>
            <SettingRow label="Fire"><Toggle value={s.animations.fire} /></SettingRow>
            <SettingRow label="Portal"><Toggle value={s.animations.portal} /></SettingRow>
            <SettingRow label="Block Animations"><Toggle value={s.animations.block_animations} /></SettingRow>
            <SettingRow label="Smooth Leaves"><Toggle value={s.animations.smd_leaves} /></SettingRow>
          </>
        )}
        {tab === "Particles" && (
          <>
            <SettingRow label="All Particles"><Stepper value={s.particles.all_particles} /></SettingRow>
            <SettingRow label="Rain Splash"><Toggle value={s.particles.rain_splash} /></SettingRow>
            <SettingRow label="Explosion"><Toggle value={s.particles.explosion} /></SettingRow>
            <SettingRow label="Block Break"><Toggle value={s.particles.block_break} /></SettingRow>
            <SettingRow label="Smoke"><Toggle value={s.particles.smoke} /></SettingRow>
          </>
        )}
        {tab === "Details" && (
          <>
            <SettingRow label="Clouds"><Stepper value={s.video.clouds} /></SettingRow>
            <SettingRow label="Entity Shadows"><Toggle value={s.video.entity_shadows} /></SettingRow>
            <SettingRow label="Biome Blend"><Stepper value={s.video.biome_blend} /></SettingRow>
          </>
        )}
        {tab === "Performance" && (
          <>
            <SettingRow label="Render Regions"><Toggle value={s.quality.render_regions} /></SettingRow>
            <SettingRow label="Persistent Mapping"><Toggle value={s.quality.use_persistent_mapping} /></SettingRow>
            <SettingRow label="Animate Only Visible"><Toggle value={s.quality.animate_only_visible} /></SettingRow>
            <SettingRow label="Max Framerate"><Stepper value={s.video.maxFramerate} suffix=" fps" /></SettingRow>
          </>
        )}
      </div>
      <div className="mt-4 max-w-xs mx-auto">
        <MenuButton onClick={back}>Done</MenuButton>
      </div>
    </div>
  );
};

export const MouseSettingsScreen = ({ s, back }: Props) => (
  <Panel title="Mouse Settings" back={back}>
    <SettingRow label="Sensitivity"><Slider value={s.mouse.sensitivity} max={200} /></SettingRow>
    <SettingRow label="Invert Mouse Y"><Toggle value={s.mouse.invert_y} /></SettingRow>
    <SettingRow label="Raw Input"><Toggle value={s.mouse.raw_input} /></SettingRow>
    <SettingRow label="Touchscreen Mode"><Toggle value={s.mouse.touchscreen} /></SettingRow>
    <SettingRow label="Discrete Scrolling"><Toggle value={s.mouse.discrete_scrolling} /></SettingRow>
  </Panel>
);

export const SoundScreen = ({ s, back }: Props) => (
  <Panel title="Music & Sounds" back={back}>
    <SettingRow label="Master Volume"><Slider value={s.sound.master} /></SettingRow>
    <SettingRow label="Music"><Slider value={s.sound.music} /></SettingRow>
    <SettingRow label="Jukebox / Note Blocks"><Slider value={s.sound.jukebox} /></SettingRow>
    <SettingRow label="Weather"><Slider value={s.sound.weather} /></SettingRow>
    <SettingRow label="Blocks"><Slider value={s.sound.blocks} /></SettingRow>
    <SettingRow label="Hostile Creatures"><Slider value={s.sound.hostile} /></SettingRow>
    <SettingRow label="Friendly Creatures"><Slider value={s.sound.friendly} /></SettingRow>
    <SettingRow label="Players"><Slider value={s.sound.players} /></SettingRow>
    <SettingRow label="Ambient / Environment"><Slider value={s.sound.ambient} /></SettingRow>
    <SettingRow label="Voice / Speech"><Slider value={s.sound.voice} /></SettingRow>
    <SettingRow label="Show Subtitles"><Toggle value={s.sound.subtitles} /></SettingRow>
  </Panel>
);

export const ChatScreen = ({ s, back }: Props) => (
  <Panel title="Chat Settings" back={back}>
    <SettingRow label="Chat Visibility"><Stepper value={s.chat.chat_visibility} /></SettingRow>
    <SettingRow label="Colors"><Toggle value={s.chat.colors} /></SettingRow>
    <SettingRow label="Web Links"><Toggle value={s.chat.web_links} /></SettingRow>
    <SettingRow label="Prompt On Links"><Toggle value={s.chat.prompt_on_links} /></SettingRow>
    <SettingRow label="Text Background Opacity"><Slider value={s.chat.text_background} /></SettingRow>
    <SettingRow label="Line Spacing"><Slider value={s.chat.line_spacing} /></SettingRow>
    <SettingRow label="Chat Delay"><Stepper value={`${s.chat.chat_delay}s`} /></SettingRow>
    <SettingRow label="Reduced Debug Info"><Toggle value={s.chat.reduced_debug} /></SettingRow>
    <SettingRow label="Auto-Suggest Commands"><Toggle value={s.chat.auto_suggest} /></SettingRow>
  </Panel>
);

export const AccessibilityScreen = ({ s, back }: Props) => (
  <Panel title="Accessibility Settings" back={back}>
    <SettingRow label="Narrator"><Stepper value={s.accessibility.narrator} /></SettingRow>
    <SettingRow label="Show Subtitles"><Toggle value={s.accessibility.subtitles} /></SettingRow>
    <SettingRow label="High Contrast"><Toggle value={s.accessibility.high_contrast} /></SettingRow>
    <SettingRow label="Monochrome Logo"><Toggle value={s.accessibility.monochrome_logo} /></SettingRow>
    <SettingRow label="Hide Lightning Flashes"><Toggle value={s.accessibility.hide_lightning_flashes} /></SettingRow>
    <SettingRow label="Hide Splash Texts"><Toggle value={s.accessibility.hide_splash_texts} /></SettingRow>
    <SettingRow label="Text Background Opacity"><Slider value={s.accessibility.text_background_opacity} /></SettingRow>
    <SettingRow label="Darkness Pulsing"><Slider value={s.accessibility.darkness_pulsing} /></SettingRow>
    <SettingRow label="Damage Tilt"><Slider value={s.accessibility.damage_tilt} /></SettingRow>
    <SettingRow label="Glint Speed"><Slider value={s.accessibility.glint_speed} /></SettingRow>
    <SettingRow label="Glint Strength"><Slider value={s.accessibility.glint_strength} /></SettingRow>
    <SettingRow label="Panorama Speed"><Slider value={s.accessibility.panorama_speed} /></SettingRow>
  </Panel>
);

export const ControlsScreen = ({ s, back }: Props) => (
  <Panel title="Controls" back={back}>
    {s.controls.map((c) => (
      <SettingRow key={c.action} label={c.action}>
        <span className="mc-toggle" style={{ minWidth: 120 }}>{c.key}</span>
      </SettingRow>
    ))}
  </Panel>
);

export const StatisticsScreen = ({ back }: { back: () => void }) => (
  <Panel title="Statistics" back={back}>
    <SettingRow label="Times Booted"><Stepper value="∞" /></SettingRow>
    <SettingRow label="Time Played"><Stepper value="Way Too Long" /></SettingRow>
    <SettingRow label="Enemies Clapped"><Stepper value="9999+" /></SettingRow>
    <SettingRow label="Crits Landed"><Stepper value="Uncountable" /></SettingRow>
    <SettingRow label="Montages Recorded"><Stepper value="On My Channel" /></SettingRow>
    <SettingRow label="Subs Gained"><Stepper value="Growing" /></SettingRow>
  </Panel>
);

export const CreditsScreen = ({ s, back }: Props) => (
  <Panel title="Credits" back={back}>
    <div className="text-center py-4 space-y-3">
      <p className="font-pixel text-red-500 text-lg">DRAEYEX</p>
      <p className="font-pixel-body text-white/80 text-xl">Built by {s.credits.author}</p>
      <p className="font-pixel-body text-white/60 text-lg">© {s.credits.year}</p>
      <div className="pt-4 space-y-2">
        {s.credits.thanks.map((t, i) => (
          <p key={i} className="font-pixel-body text-white/70 text-lg">{t}</p>
        ))}
      </div>
    </div>
  </Panel>
);
