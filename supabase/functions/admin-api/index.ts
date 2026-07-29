import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-admin-password",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  const ADMIN_PASSWORD = Deno.env.get("ADMIN_PASSWORD");
  if (!ADMIN_PASSWORD) return json({ error: "Server misconfigured" }, 500);

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  try {
    const url = new URL(req.url);
    const action = url.searchParams.get("action");
    const headerPwd = req.headers.get("x-admin-password");

    const requirePwd = () => headerPwd === ADMIN_PASSWORD;

    if (action === "verify") {
      if (!requirePwd()) return json({ ok: false }, 401);
      return json({ ok: true });
    }

    // ===== TEXTURE PACK UPLOAD (multipart) =====
    if (action === "upload") {
      const form = await req.formData();
      const pwd = form.get("password")?.toString();
      if (pwd !== ADMIN_PASSWORD) return json({ error: "Unauthorized" }, 401);

      const title = form.get("title")?.toString().trim();
      const description = form.get("description")?.toString().trim() || null;
      const mc_version = form.get("mc_version")?.toString().trim() || null;
      const resolution = form.get("resolution")?.toString().trim() || null;
      const zipFile = form.get("zipFile") as File | null;
      const imageFile = form.get("imageFile") as File | null;

      if (!title || title.length > 100) return json({ error: "Invalid title" }, 400);
      if (!zipFile) return json({ error: "Missing zip file" }, 400);

      const ts = Date.now();
      const zipPath = `${ts}-${zipFile.name}`;
      const { error: zErr } = await supabase.storage
        .from("texturepack-files")
        .upload(zipPath, zipFile, { contentType: zipFile.type || "application/zip" });
      if (zErr) return json({ error: zErr.message }, 500);
      const file_url = supabase.storage.from("texturepack-files").getPublicUrl(zipPath).data.publicUrl;

      let image_url: string | null = null;
      if (imageFile && imageFile.size > 0) {
        const imgPath = `${ts}-${imageFile.name}`;
        const { error: iErr } = await supabase.storage
          .from("texturepack-images")
          .upload(imgPath, imageFile, { contentType: imageFile.type });
        if (iErr) return json({ error: iErr.message }, 500);
        image_url = supabase.storage.from("texturepack-images").getPublicUrl(imgPath).data.publicUrl;
      }

      const { error: dbErr } = await supabase.from("texture_packs").insert({
        title, description, mc_version, resolution, file_url, image_url,
      });
      if (dbErr) return json({ error: dbErr.message }, 500);
      return json({ ok: true });
    }

    if (action === "delete") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const { id } = await req.json();
      if (!id) return json({ error: "Missing id" }, 400);
      const { error } = await supabase.from("texture_packs").delete().eq("id", id);
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    // ===== MODS =====
    if (action === "mod-add") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const body = await req.json();
      const { name, modrinth_url, mc_version, category, sort_order } = body;
      if (!name) return json({ error: "Name required" }, 400);
      const { error } = await supabase.from("mods").insert({
        name, modrinth_url: modrinth_url || null, mc_version: mc_version || null,
        category: category || null, sort_order: sort_order ?? 0,
      });
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    if (action === "mod-update") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const { id, ...fields } = await req.json();
      if (!id) return json({ error: "Missing id" }, 400);
      const { error } = await supabase.from("mods").update(fields).eq("id", id);
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    if (action === "mod-delete") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const { id } = await req.json();
      if (!id) return json({ error: "Missing id" }, 400);
      const { error } = await supabase.from("mods").delete().eq("id", id);
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    // ===== MODPACK SETTINGS =====
    if (action === "settings-update") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const { download_url, mc_version, description } = await req.json();
      const { error } = await supabase.from("modpack_settings").upsert({
        id: 1,
        download_url: download_url || null,
        mc_version: mc_version || null,
        description: description || null,
        updated_at: new Date().toISOString(),
      });
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    // ===== TEXTURE PACK SELECTION =====
    if (action === "pack-set-selected") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const { id, is_selected } = await req.json();
      if (!id) return json({ error: "Missing id" }, 400);
      const { error } = await supabase.from("texture_packs").update({ is_selected: !!is_selected }).eq("id", id);
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    // ===== GAME SETTINGS (pause menu) =====
    if (action === "game-settings-update") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const { data } = await req.json();
      if (typeof data !== "object" || data === null) return json({ error: "Invalid data" }, 400);
      const { error } = await supabase.from("game_settings").upsert({
        id: 1,
        data,
        updated_at: new Date().toISOString(),
      });
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    return json({ error: "Unknown action" }, 400);
  } catch (e) {
    return json({ error: (e as Error).message }, 500);
  }
});
