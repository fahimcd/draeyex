
-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage roles" ON public.user_roles
  FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Texture packs
CREATE TABLE public.texture_packs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  mc_version TEXT,
  resolution TEXT,
  image_url TEXT,
  file_url TEXT NOT NULL,
  downloads INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);
ALTER TABLE public.texture_packs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view texture packs" ON public.texture_packs
  FOR SELECT USING (true);
CREATE POLICY "Admins can insert texture packs" ON public.texture_packs
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update texture packs" ON public.texture_packs
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete texture packs" ON public.texture_packs
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES
  ('texturepack-files', 'texturepack-files', true),
  ('texturepack-images', 'texturepack-images', true);

CREATE POLICY "Public read texturepack files" ON storage.objects
  FOR SELECT USING (bucket_id IN ('texturepack-files', 'texturepack-images'));
CREATE POLICY "Admins upload texturepack files" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (
    bucket_id IN ('texturepack-files', 'texturepack-images')
    AND public.has_role(auth.uid(), 'admin')
  );
CREATE POLICY "Admins update texturepack files" ON storage.objects
  FOR UPDATE TO authenticated USING (
    bucket_id IN ('texturepack-files', 'texturepack-images')
    AND public.has_role(auth.uid(), 'admin')
  );
CREATE POLICY "Admins delete texturepack files" ON storage.objects
  FOR DELETE TO authenticated USING (
    bucket_id IN ('texturepack-files', 'texturepack-images')
    AND public.has_role(auth.uid(), 'admin')
  );
