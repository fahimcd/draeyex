DROP POLICY IF EXISTS "Anyone can view game settings" ON public.game_settings;
CREATE POLICY "Public can view active game settings" ON public.game_settings
  FOR SELECT TO public
  USING (id = 1);