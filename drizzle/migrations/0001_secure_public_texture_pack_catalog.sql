DROP POLICY IF EXISTS "Anyone can view texture packs" ON public.texture_packs;
CREATE POLICY "Admins can view texture packs"
  ON public.texture_packs
  FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
REVOKE ALL ON TABLE public.texture_packs FROM anon;
GRANT SELECT ON TABLE public.texture_packs TO authenticated;

CREATE OR REPLACE VIEW public.public_texture_packs
  WITH (security_barrier = true)
AS
SELECT
  id,
  title,
  description,
  mc_version,
  resolution,
  CASE
    WHEN image_url ~* '^https://'
      AND image_url !~* '/storage/v1/object/'
      AND image_url !~* '/__l5e/assets-v1/'
      AND image_url !~* '^https://[^/]*@'
    THEN image_url
    ELSE NULL
  END AS image_url,
  CASE
    WHEN file_url ~* '^https://'
      AND file_url !~* '/storage/v1/object/'
      AND file_url !~* '/__l5e/assets-v1/'
      AND file_url !~* '^https://[^/]*@'
    THEN file_url
    ELSE NULL
  END AS file_url,
  created_at,
  is_selected
FROM public.texture_packs;
GRANT SELECT ON public.public_texture_packs TO anon, authenticated;

DROP POLICY IF EXISTS "Public read texturepack files" ON storage.objects;