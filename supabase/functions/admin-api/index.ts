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
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!ADMIN_PASSWORD || !supabaseUrl || !serviceRoleKey) return json({ error: "Server misconfigured" }, 500);

  const supabase = createClient(
    supabaseUrl,
    serviceRoleKey,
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

    if (action === "pack-list") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const { data, error } = await supabase
        .from("texture_packs")
        .select("id, title, description, mc_version, resolution, downloads, file_url, image_url, created_at, is_selected")
        .order("created_at", { ascending: false });
      if (error) return json({ error: "Could not load texture packs" }, 500);
      return json({ packs: data ?? [] });
    }

    // ===== EXTERNALLY HOSTED TEXTURE PACK LINKS =====
    const isExternalPackUrl = (value: unknown): value is string => {
      if (typeof value !== "string" || value.length > 2048) return false;
      try {
        const parsed = new URL(value.trim());
        return parsed.protocol === "https:" &&
          Boolean(parsed.hostname) &&
          !parsed.username &&
          !parsed.password &&
          !/\/storage\/v1\/object\//i.test(parsed.pathname) &&
          !/\/__l5e\/assets-v1\//i.test(parsed.pathname);
      } catch {
        return false;
      }
    };

    if (action === "pack-add" || action === "pack-update") {
      if (!requirePwd()) return json({ error: "Unauthorized" }, 401);
      const body = await req.json();
      const id = typeof body.id === "string" ? body.id : "";
      const title = typeof body.title === "string" ? body.title.trim() : "";
      const file_url = typeof body.file_url === "string" ? body.file_url.trim() : "";
      const image_url = typeof body.image_url === "string" ? body.image_url.trim() : "";

      if (!title || title.length > 100) return json({ error: "Title must be 1–100 characters" }, 400);
      if (!isExternalPackUrl(file_url)) return json({ error: "Download URL must be an external HTTPS link, not app storage" }, 400);
      if (image_url && !isExternalPackUrl(image_url)) return json({ error: "Preview URL must be an external HTTPS link" }, 400);
      if (action === "pack-update" && !id) return json({ error: "Missing pack ID" }, 400);

      const packFields = {
        title,
        description: typeof body.description === "string" ? body.description.trim() || null : null,
        mc_version: typeof body.mc_version === "string" ? body.mc_version.trim() || null : null,
        resolution: typeof body.resolution === "string" ? body.resolution.trim() || null : null,
        file_url,
        image_url: image_url || null,
      };
      const result = action === "pack-add"
        ? await supabase.from("texture_packs").insert(packFields)
        : await supabase.from("texture_packs").update(packFields).eq("id", id);
      if (result.error) return json({ error: result.error.message }, 500);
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
