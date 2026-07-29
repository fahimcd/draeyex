# /draeyexgame — Minecraft Pause Menu Clone

A premium, original CSS recreation of the Minecraft Java 1.21 pause menu at `/draeyexgame`, backed by editable data from the admin panel. No Minecraft assets — everything is CSS + a free pixel font (Press Start 2P / VT323 via Google Fonts).

## Scope

### New route
- `/draeyexgame` — full-screen overlay pause menu on top of a blurred snapshot of the homepage background (dark radial + grid pattern already in the site).

### Menu system
Single-page app with an internal "screen" state machine (no route changes):
- **Main menu**: Back to Website, Mods, Texture Packs, Video Settings, Controls, Mouse Settings, Music & Sounds, Accessibility, Chat Settings, Statistics, Credits.
- **Mods screen**: Fabric Mod Menu layout — left scrollable searchable list (icon + name + Client badge), right detail pane (icon, version, description, author, buttons: Website, Discord, Issues, License, Credits). Data from `mods` table.
- **Texture Packs screen**: two columns — "Selected" (DRAEYEX Pack pinned on top) and "Available" (Default Pack + others). Clicking a pack opens its download URL. Data from `texture_packs`.
- **Video Settings**: Sodium-style tabs — General, Quality, Animations, Particles, Details, Render, Performance, Advanced, Extras. Each row = label + toggle/stepper/slider.
- **Mouse / Controls / Music & Sound / Chat / Accessibility / Statistics / Credits**: static screens rendered from a settings blob (editable in admin as JSON).

### Interactions
- ESC closes menu (navigates to `/`).
- Arrow keys / Enter for keyboard navigation on main menu.
- Buttons: pixel border, hover brightens + subtle scale, active press-down (translateY 1px), 60 FPS transitions.
- Background: fixed dark overlay with `backdrop-filter: blur(8px)` over grid pattern.
- Fully responsive (menu becomes single-column on mobile; mod list stacks above details).

### Design tokens (added to `index.css`)
- Pixel font: `"Press Start 2P"` for buttons/headers, `"VT323"` for body copy.
- Minecraft-ish button colors via CSS vars: stone gray gradient, 2px inset light/dark borders drawn with `box-shadow` (no images).
- Reuses existing red accent for DRAEYEX branding highlights.

### Admin panel additions (`/admin`)
New **GAME** tab alongside existing MODS / PACKS / SETTINGS:
- Mods: existing table already supports name / URL / version / category / sort_order. Add fields via migration: `description`, `author`, `icon_url`, `discord_url`, `issues_url`, `license`, `is_client` (bool). Reorder via up/down arrows (simple, no drag-drop lib to keep scope tight).
- Texture Packs: already exists — add `is_selected` bool so DRAEYEX Pack shows in "Selected" section.
- Game Settings: single JSON blob stored in a new `game_settings` table (one row). Admin edits per-category forms (video, mouse, controls, sound, chat, accessibility). Defaults seeded from the values in your spec.

### Data flow
- Public page reads mods / texture_packs / game_settings directly (existing RLS already allows public SELECT).
- All writes go through existing `admin-api` edge function with new actions: `mod-update` (already exists — extend fields), `pack-set-selected`, `game-settings-update`.

## Technical details

### Files
- `src/pages/DraeyexGame.tsx` — top-level overlay + screen router.
- `src/components/game/MenuButton.tsx` — pixel button primitive.
- `src/components/game/screens/` — one file per screen (MainMenu, Mods, TexturePacks, VideoSettings, MouseSettings, Controls, Sound, Chat, Accessibility, Statistics, Credits).
- `src/lib/gameDefaults.ts` — default settings blob matching your spec.
- `src/index.css` — pixel font imports + `.mc-btn`, `.mc-panel`, `.mc-tab` utilities.
- `src/pages/Admin.tsx` — new GAME tab.
- `supabase/functions/admin-api/index.ts` — new actions.

### Migration
```
ALTER TABLE mods ADD COLUMN description text, author text, icon_url text,
  discord_url text, issues_url text, license text, is_client bool DEFAULT true;
ALTER TABLE texture_packs ADD COLUMN is_selected bool DEFAULT false;
CREATE TABLE game_settings (id int PRIMARY KEY DEFAULT 1, data jsonb NOT NULL, updated_at timestamptz DEFAULT now());
-- GRANTs + RLS: public SELECT, admin ALL via has_role.
```

### Route
Add `<Route path="/draeyexgame" element={<DraeyexGame />} />` to `App.tsx`. Add nav link "GAME" in `Navbar.tsx`.

## Out of scope (unless you ask)
- Real drag-and-drop reordering (using up/down arrow buttons instead — faster to ship, same result).
- Persisting user setting choices (settings are display-only mirrors of your configured values, editable only by admin).
- Sound effects on clicks.

Confirm and I'll build it end-to-end.