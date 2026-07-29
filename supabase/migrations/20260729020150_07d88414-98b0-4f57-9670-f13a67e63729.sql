
ALTER TABLE public.mods
  ADD COLUMN IF NOT EXISTS description text,
  ADD COLUMN IF NOT EXISTS author text,
  ADD COLUMN IF NOT EXISTS icon_url text,
  ADD COLUMN IF NOT EXISTS discord_url text,
  ADD COLUMN IF NOT EXISTS issues_url text,
  ADD COLUMN IF NOT EXISTS license text,
  ADD COLUMN IF NOT EXISTS is_client boolean NOT NULL DEFAULT true;

ALTER TABLE public.texture_packs
  ADD COLUMN IF NOT EXISTS is_selected boolean NOT NULL DEFAULT false;

CREATE TABLE IF NOT EXISTS public.game_settings (
  id integer PRIMARY KEY DEFAULT 1,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT game_settings_single_row CHECK (id = 1)
);

GRANT SELECT ON public.game_settings TO anon, authenticated;
GRANT ALL ON public.game_settings TO service_role;

ALTER TABLE public.game_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view game settings"
  ON public.game_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can update game settings"
  ON public.game_settings FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

INSERT INTO public.game_settings (id, data) VALUES (1, '{}'::jsonb)
  ON CONFLICT (id) DO NOTHING;
