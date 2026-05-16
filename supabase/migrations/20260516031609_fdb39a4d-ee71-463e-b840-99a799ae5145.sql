
CREATE TABLE public.mods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  modrinth_url TEXT,
  mc_version TEXT,
  category TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.mods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view mods"
ON public.mods FOR SELECT
USING (true);

CREATE POLICY "Admins can insert mods"
ON public.mods FOR INSERT TO authenticated
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update mods"
ON public.mods FOR UPDATE TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete mods"
ON public.mods FOR DELETE TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add modpack_file_url to texture_packs? No, separate. Add a settings table for modpack download link.
CREATE TABLE public.modpack_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  download_url TEXT,
  mc_version TEXT,
  description TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT single_row CHECK (id = 1)
);

ALTER TABLE public.modpack_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view modpack settings"
ON public.modpack_settings FOR SELECT USING (true);

CREATE POLICY "Admins can update modpack settings"
ON public.modpack_settings FOR ALL TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

INSERT INTO public.modpack_settings (id, mc_version, description) VALUES (1, '1.21.11', 'DRAEYEX''s personal Fabric PvP modpack — fully tuned for competitive Minecraft PvP.');

-- Seed mods (excludes HealthIndicators, Chat Heads; includes Better Capes, Searchables)
INSERT INTO public.mods (name, modrinth_url, category, sort_order) VALUES
('Almanac', 'https://modrinth.com/mod/almanac', 'Utility', 10),
('Anchor Optimizer', 'https://modrinth.com/mod/anchor-optimizer', 'Performance', 20),
('AppleSkin', 'https://modrinth.com/mod/appleskin', 'HUD', 30),
('Architectury API', 'https://modrinth.com/mod/architectury-api', 'Library', 40),
('Bactromod', 'https://modrinth.com/mod/bactromod', 'Performance', 50),
('Bad Optimizations', 'https://modrinth.com/mod/badoptimizations', 'Performance', 60),
('Better Capes', 'https://modrinth.com/mod/bettercapes', 'Visual', 65),
('Better Ping Display', 'https://modrinth.com/mod/better-ping-display', 'HUD', 70),
('C2ME', 'https://modrinth.com/mod/c2me-fabric', 'Performance', 80),
('Cleanview', 'https://modrinth.com/mod/cleanview', 'Visual', 90),
('Cloth Config API', 'https://modrinth.com/mod/cloth-config', 'Library', 100),
('Combat Hitbox', 'https://modrinth.com/mod/combat-hitbox', 'PvP', 110),
('Consumable Optimizer', 'https://modrinth.com/mod/consumable-optimizer', 'PvP', 115),
('Controlling', 'https://modrinth.com/mod/controlling', 'Utility', 120),
('Crosshair Indicator', 'https://modrinth.com/mod/crosshair-indicator', 'PvP', 130),
('Custom Skin Loader', 'https://modrinth.com/mod/customskinloader', 'Visual', 140),
('CutThrough', 'https://modrinth.com/mod/cutthrough', 'Visual', 150),
('Entity Culling', 'https://modrinth.com/mod/entityculling', 'Performance', 160),
('Entity View Distance', 'https://modrinth.com/mod/entity-view-distance', 'Performance', 170),
('Exordium', 'https://modrinth.com/mod/exordium', 'Performance', 180),
('Fabric API', 'https://modrinth.com/mod/fabric-api', 'Library', 190),
('Fabric Language Kotlin', 'https://modrinth.com/mod/fabric-language-kotlin', 'Library', 200),
('Fast Chest', 'https://modrinth.com/mod/fast-chest', 'Performance', 210),
('FastClient HUD', 'https://modrinth.com/mod/fastclient-hud', 'HUD', 220),
('Fast IP Ping', 'https://modrinth.com/mod/fast-ip-ping', 'Performance', 230),
('FastQuit', 'https://modrinth.com/mod/fastquit', 'Performance', 240),
('FerriteCore', 'https://modrinth.com/mod/ferrite-core', 'Performance', 250),
('Forge Config API Port', 'https://modrinth.com/mod/forge-config-api-port', 'Library', 260),
('Freecam', 'https://modrinth.com/mod/freecam', 'Utility', 270),
('Fzzy Config', 'https://modrinth.com/mod/fzzy-config', 'Library', 280),
('Herobot', 'https://modrinth.com/mod/herobot', 'Utility', 290),
('Herosanchoroptimizer', 'https://modrinth.com/mod/herosanchoroptimizer', 'Performance', 300),
('IAS', 'https://modrinth.com/mod/in-game-account-switcher', 'Utility', 310),
('ImmediatelyFast', 'https://modrinth.com/mod/immediatelyfast', 'Performance', 320),
('Iris Shaders', 'https://modrinth.com/mod/iris', 'Visual', 330),
('Krypton', 'https://modrinth.com/mod/krypton', 'Performance', 340),
('LetMeDespawn', 'https://modrinth.com/mod/letmedespawn', 'Utility', 350),
('Litematica', 'https://modrinth.com/mod/litematica', 'Utility', 360),
('Lithium', 'https://modrinth.com/mod/lithium', 'Performance', 370),
('Locator Heads', 'https://modrinth.com/mod/locator-heads', 'PvP', 380),
('MaLiLib', 'https://modrinth.com/mod/malilib', 'Library', 390),
('Marlow''s Crystal Optimizer', 'https://modrinth.com/mod/marlows-crystal-optimizer', 'PvP', 400),
('Mod Menu', 'https://modrinth.com/mod/modmenu', 'Utility', 410),
('Mouse Tweaks', 'https://modrinth.com/mod/mouse-tweaks', 'Utility', 420),
('Noisium', 'https://modrinth.com/mod/noisium', 'Performance', 430),
('No Telemetry', 'https://modrinth.com/mod/no-telemetry', 'Utility', 440),
('Particle Core', 'https://modrinth.com/mod/particle-core', 'Library', 450),
('PlayerKits', 'https://modrinth.com/mod/playerkits', 'Utility', 460),
('PuzzlesLib', 'https://modrinth.com/mod/puzzles-lib', 'Library', 470),
('Reconnect', 'https://modrinth.com/mod/reconnect', 'Utility', 480),
('Reese''s Sodium Options', 'https://modrinth.com/mod/reeses-sodium-options', 'Visual', 490),
('Remove Warden Effect', 'https://modrinth.com/mod/remove-warden-effect', 'Utility', 500),
('ScalableLux', 'https://modrinth.com/mod/scalablelux', 'Performance', 510),
('Searchables', 'https://modrinth.com/mod/searchables', 'Library', 520),
('Shulker Box Tooltip', 'https://modrinth.com/mod/shulkerboxtooltip', 'Utility', 530),
('Sodium', 'https://modrinth.com/mod/sodium', 'Performance', 540),
('Sodium Extra', 'https://modrinth.com/mod/sodium-extra', 'Performance', 550),
('Status Effect Bars', 'https://modrinth.com/mod/status-effect-bars', 'HUD', 560),
('Status Effect Timer', 'https://modrinth.com/mod/statuseffecttimer', 'HUD', 570),
('TierTagger', 'https://modrinth.com/mod/tiertagger', 'PvP', 580),
('Ukulib', 'https://modrinth.com/mod/ukulib', 'Library', 590),
('Ukus Armor HUD', 'https://modrinth.com/mod/ukus-armor-hud', 'HUD', 600),
('Simple Voice Chat', 'https://modrinth.com/mod/simple-voice-chat', 'Utility', 610),
('WalksyLib', 'https://modrinth.com/mod/walksylib', 'Library', 620),
('WhoAmI', 'https://modrinth.com/mod/whoami', 'Utility', 630),
('Yet Another Config Lib', 'https://modrinth.com/mod/yacl', 'Library', 640),
('Zoomify', 'https://modrinth.com/mod/zoomify', 'Utility', 650);
