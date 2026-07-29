import { useEffect, useState } from "react";
import { LogOut, Trash2, Upload, Plus, Save, Pencil, X, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { defaultGameSettings, type GameSettings } from "@/lib/gameDefaults";

interface Pack {
  id: string;
  title: string;
  mc_version: string | null;
  resolution: string | null;
  downloads: number;
  file_url: string;
  image_url: string | null;
  is_selected: boolean;
}

interface Mod {
  id: string;
  name: string;
  modrinth_url: string | null;
  mc_version: string | null;
  category: string | null;
  sort_order: number;
  description: string | null;
  author: string | null;
  icon_url: string | null;
  discord_url: string | null;
  issues_url: string | null;
  license: string | null;
  is_client: boolean;
}

const PWD_KEY = "draeyex_admin_pwd";
type Tab = "packs" | "mods" | "settings" | "game";

const Admin = () => {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [tab, setTab] = useState<Tab>("mods");

  useEffect(() => {
    document.title = "Admin Panel // DRAEYEX";
    const stored = sessionStorage.getItem(PWD_KEY);
    if (stored) verify(stored);
  }, []);

  const verify = async (pwd: string) => {
    setVerifying(true);
    try {
      const { data, error } = await supabase.functions.invoke("admin-api?action=verify", {
        method: "POST",
        headers: { "x-admin-password": pwd },
      });
      if (error || !data?.ok) {
        sessionStorage.removeItem(PWD_KEY);
        toast({ title: "Invalid password", variant: "destructive" });
        setAuthed(false);
      } else {
        sessionStorage.setItem(PWD_KEY, pwd);
        setPassword(pwd);
        setAuthed(true);
      }
    } finally {
      setVerifying(false);
    }
  };

  const signOut = () => {
    sessionStorage.removeItem(PWD_KEY);
    setPassword("");
    setAuthed(false);
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-background grid-pattern flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-card border border-border rounded-sm p-8">
          <h1 className="font-display text-3xl tracking-wider text-center mb-1">
            DRAE<span className="text-primary">YEX</span>
          </h1>
          <p className="font-mono text-[11px] tracking-[0.25em] text-muted-foreground text-center mb-8">
            // ADMIN ACCESS
          </p>
          <form onSubmit={(e) => { e.preventDefault(); verify(password); }} className="space-y-4">
            <div>
              <label className="font-mono text-[11px] tracking-widest text-muted-foreground">PASSWORD</label>
              <input
                type="password" required autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-sm px-3 py-2.5 focus:border-primary outline-none"
              />
            </div>
            <button
              type="submit" disabled={verifying}
              className="w-full bg-primary text-primary-foreground font-display tracking-widest py-3 rounded-sm hover:shadow-red transition-all disabled:opacity-50"
            >
              {verifying ? "..." : "ENTER"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <a href="/" className="font-display text-xl tracking-wider">
            DRAE<span className="text-primary">YEX</span>{" "}
            <span className="text-muted-foreground text-sm">// ADMIN</span>
          </a>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground hover:text-primary"
          >
            <LogOut className="w-4 h-4" /> SIGN OUT
          </button>
        </div>
      </header>

      <div className="container py-6">
        <div className="flex gap-2 border-b border-border mb-8">
          {(["mods", "packs", "settings", "game"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`font-display tracking-widest text-sm px-5 py-3 border-b-2 -mb-px transition-colors ${
                tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>

        {tab === "mods" && <ModsTab password={password} />}
        {tab === "packs" && <PacksTab password={password} />}
        {tab === "settings" && <SettingsTab password={password} />}
        {tab === "game" && <GameTab password={password} />}
      </div>
    </div>
  );
};

/* ---------------- MODS TAB ---------------- */
const ModsTab = ({ password }: { password: string }) => {
  const [mods, setMods] = useState<Mod[]>([]);
  const [editing, setEditing] = useState<Partial<Mod> | null>(null);

  const load = async () => {
    const { data } = await supabase.from("mods").select("*").order("sort_order", { ascending: true });
    setMods((data as Mod[]) || []);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing?.name) return toast({ title: "Name required", variant: "destructive" });
    const isEdit = !!editing.id;
    const action = isEdit ? "mod-update" : "mod-add";
    const payload: any = {
      name: editing.name,
      modrinth_url: editing.modrinth_url || null,
      mc_version: editing.mc_version || null,
      category: editing.category || null,
      sort_order: editing.sort_order ?? (mods.length + 1) * 10,
      description: editing.description || null,
      author: editing.author || null,
      icon_url: editing.icon_url || null,
      discord_url: editing.discord_url || null,
      issues_url: editing.issues_url || null,
      license: editing.license || null,
      is_client: editing.is_client ?? true,
    };
    if (isEdit) payload.id = editing.id;

    const { data, error } = await supabase.functions.invoke(`admin-api?action=${action}`, {
      method: "POST",
      headers: { "x-admin-password": password },
      body: payload,
    });
    if (error || data?.error) {
      toast({ title: "Error", description: data?.error || error?.message, variant: "destructive" });
    } else {
      toast({ title: isEdit ? "Mod updated" : "Mod added" });
      setEditing(null);
      load();
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this mod?")) return;
    const { data, error } = await supabase.functions.invoke("admin-api?action=mod-delete", {
      method: "POST",
      headers: { "x-admin-password": password },
      body: { id },
    });
    if (error || data?.error) toast({ title: "Error", description: data?.error || error?.message, variant: "destructive" });
    else load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl tracking-wider skew-text italic">MODS ({mods.length})</h2>
        <button
          onClick={() => setEditing({ name: "", modrinth_url: "", category: "", mc_version: "" })}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display tracking-widest text-xs px-4 py-2 rounded-sm hover:shadow-red transition-all"
        >
          <Plus className="w-4 h-4" /> ADD MOD
        </button>
      </div>

      {editing && (
        <div className="bg-card border border-primary/40 rounded-sm p-5 space-y-3">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] tracking-widest text-primary">
              // {editing.id ? "EDIT MOD" : "NEW MOD"}
            </p>
            <button onClick={() => setEditing(null)} className="text-muted-foreground hover:text-primary">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <Field label="NAME *">
              <input className={inputCls} value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            </Field>
            <Field label="MODRINTH URL">
              <input className={inputCls} placeholder="https://modrinth.com/mod/..." value={editing.modrinth_url || ""} onChange={(e) => setEditing({ ...editing, modrinth_url: e.target.value })} />
            </Field>
            <Field label="CATEGORY">
              <input className={inputCls} placeholder="Performance, PvP, HUD..." value={editing.category || ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
            </Field>
            <Field label="MC VERSION">
              <input className={inputCls} placeholder="1.21.11" value={editing.mc_version || ""} onChange={(e) => setEditing({ ...editing, mc_version: e.target.value })} />
            </Field>
            <Field label="AUTHOR">
              <input className={inputCls} value={editing.author || ""} onChange={(e) => setEditing({ ...editing, author: e.target.value })} />
            </Field>
            <Field label="ICON URL">
              <input className={inputCls} placeholder="https://..." value={editing.icon_url || ""} onChange={(e) => setEditing({ ...editing, icon_url: e.target.value })} />
            </Field>
            <Field label="DISCORD URL">
              <input className={inputCls} value={editing.discord_url || ""} onChange={(e) => setEditing({ ...editing, discord_url: e.target.value })} />
            </Field>
            <Field label="ISSUES URL">
              <input className={inputCls} value={editing.issues_url || ""} onChange={(e) => setEditing({ ...editing, issues_url: e.target.value })} />
            </Field>
            <Field label="LICENSE">
              <input className={inputCls} placeholder="MIT, LGPL..." value={editing.license || ""} onChange={(e) => setEditing({ ...editing, license: e.target.value })} />
            </Field>
            <Field label="SORT ORDER">
              <input type="number" className={inputCls} value={editing.sort_order ?? ""} onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value) || 0 })} />
            </Field>
            <Field label="CLIENT MOD">
              <label className="flex items-center gap-2 mt-2">
                <input type="checkbox" checked={editing.is_client ?? true} onChange={(e) => setEditing({ ...editing, is_client: e.target.checked })} />
                <span className="font-mono text-xs">Runs on client</span>
              </label>
            </Field>
          </div>
          <Field label="DESCRIPTION">
            <textarea className={inputCls} rows={3} value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
          </Field>
          <button onClick={save} className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display tracking-widest text-xs px-4 py-2 rounded-sm hover:shadow-red transition-all">
            <Save className="w-4 h-4" /> SAVE
          </button>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-2">
        {mods.map((m) => (
          <div key={m.id} className="bg-card border border-border rounded-sm p-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-display tracking-wider text-sm truncate">{m.name}</p>
              <p className="font-mono text-[10px] tracking-widest text-muted-foreground truncate">
                {m.category || "—"} · #{m.sort_order}
                {m.modrinth_url ? " · linked" : " · no link"}
              </p>
            </div>
            <button onClick={() => setEditing(m)} className="p-2 text-muted-foreground hover:text-primary" aria-label="Edit">
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => remove(m.id)} className="p-2 text-muted-foreground hover:text-primary" aria-label="Delete">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- SETTINGS TAB ---------------- */
const SettingsTab = ({ password }: { password: string }) => {
  const [downloadUrl, setDownloadUrl] = useState("");
  const [mcVersion, setMcVersion] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from("modpack_settings").select("*").eq("id", 1).maybeSingle().then(({ data }) => {
      if (data) {
        setDownloadUrl(data.download_url || "");
        setMcVersion(data.mc_version || "");
        setDescription(data.description || "");
      }
    });
  }, []);

  const save = async () => {
    setSaving(true);
    const { data, error } = await supabase.functions.invoke("admin-api?action=settings-update", {
      method: "POST",
      headers: { "x-admin-password": password },
      body: { download_url: downloadUrl, mc_version: mcVersion, description },
    });
    setSaving(false);
    if (error || data?.error) toast({ title: "Error", description: data?.error || error?.message, variant: "destructive" });
    else toast({ title: "Settings saved" });
  };

  return (
    <div className="max-w-2xl space-y-4">
      <h2 className="font-display text-2xl tracking-wider skew-text italic mb-2">MODPACK SETTINGS</h2>
      <Field label="DOWNLOAD URL (Modrinth / Direct)">
        <input className={inputCls} placeholder="https://modrinth.com/modpack/..." value={downloadUrl} onChange={(e) => setDownloadUrl(e.target.value)} />
      </Field>
      <Field label="MC VERSION">
        <input className={inputCls} placeholder="1.21.11" value={mcVersion} onChange={(e) => setMcVersion(e.target.value)} />
      </Field>
      <Field label="DESCRIPTION">
        <textarea className={inputCls} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
      </Field>
      <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display tracking-widest text-xs px-4 py-2 rounded-sm hover:shadow-red transition-all disabled:opacity-50">
        <Save className="w-4 h-4" /> {saving ? "SAVING..." : "SAVE"}
      </button>
    </div>
  );
};

/* ---------------- PACKS TAB (existing texturepack uploader) ---------------- */
const PacksTab = ({ password }: { password: string }) => {
  const [packs, setPacks] = useState<Pack[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mcVersion, setMcVersion] = useState("");
  const [resolution, setResolution] = useState("");
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("texture_packs").select("*").order("created_at", { ascending: false });
    setPacks((data as Pack[]) || []);
  };
  useEffect(() => { load(); }, []);

  const upload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipFile || !title) return toast({ title: "Title and ZIP required", variant: "destructive" });
    setUploading(true);
    try {
      const form = new FormData();
      form.append("password", password);
      form.append("title", title);
      form.append("description", description);
      form.append("mc_version", mcVersion);
      form.append("resolution", resolution);
      form.append("zipFile", zipFile);
      if (imageFile) form.append("imageFile", imageFile);
      const { data, error } = await supabase.functions.invoke("admin-api?action=upload", { method: "POST", body: form });
      if (error || data?.error) throw new Error(data?.error || error?.message);
      toast({ title: "Pack uploaded" });
      setTitle(""); setDescription(""); setMcVersion(""); setResolution(""); setZipFile(null); setImageFile(null);
      (document.getElementById("zip-input") as HTMLInputElement).value = "";
      const img = document.getElementById("img-input") as HTMLInputElement;
      if (img) img.value = "";
      load();
    } catch (err: any) {
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this pack?")) return;
    const { data, error } = await supabase.functions.invoke("admin-api?action=delete", {
      method: "POST",
      headers: { "x-admin-password": password },
      body: { id },
    });
    if (error || data?.error) toast({ title: "Error", description: data?.error || error?.message, variant: "destructive" });
    else load();
  };

  return (
    <div className="grid lg:grid-cols-2 gap-10">
      <section>
        <h2 className="font-display text-2xl tracking-wider mb-6 skew-text italic">UPLOAD PACK</h2>
        <form onSubmit={upload} className="space-y-4 bg-card border border-border rounded-sm p-6">
          <Field label="TITLE *"><input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={100} className={inputCls} /></Field>
          <Field label="DESCRIPTION"><textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} rows={3} className={inputCls} /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="MC VERSION"><input value={mcVersion} onChange={(e) => setMcVersion(e.target.value)} placeholder="1.8.9" className={inputCls} /></Field>
            <Field label="RESOLUTION"><input value={resolution} onChange={(e) => setResolution(e.target.value)} placeholder="32x" className={inputCls} /></Field>
          </div>
          <Field label="TEXTURE PACK ZIP *"><input id="zip-input" type="file" accept=".zip" required onChange={(e) => setZipFile(e.target.files?.[0] || null)} className={inputCls} /></Field>
          <Field label="PREVIEW IMAGE"><input id="img-input" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className={inputCls} /></Field>
          <button type="submit" disabled={uploading} className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-display tracking-widest py-3 rounded-sm hover:shadow-red transition-all disabled:opacity-50">
            <Upload className="w-4 h-4" /> {uploading ? "UPLOADING..." : "UPLOAD PACK"}
          </button>
        </form>
      </section>

      <section>
        <h2 className="font-display text-2xl tracking-wider mb-6 skew-text italic">EXISTING PACKS ({packs.length})</h2>
        <div className="space-y-3">
          {packs.length === 0 && <p className="font-mono text-sm text-muted-foreground">// NO PACKS YET</p>}
          {packs.map((p) => (
            <div key={p.id} className={`bg-card border rounded-sm p-4 flex items-center gap-4 ${p.is_selected ? "border-primary" : "border-border"}`}>
              {p.image_url && <img src={p.image_url} alt={p.title} className="w-16 h-16 object-cover rounded-sm" />}
              <div className="flex-1 min-w-0">
                <p className="font-display tracking-wider truncate">
                  {p.title}
                  {p.is_selected && <span className="ml-2 text-[10px] font-mono text-primary">// SELECTED</span>}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground tracking-widest">
                  {p.resolution || "—"} · {p.mc_version || "—"} · {p.downloads} DLs
                </p>
              </div>
              <button
                onClick={async () => {
                  const { data, error } = await supabase.functions.invoke("admin-api?action=pack-set-selected", {
                    method: "POST",
                    headers: { "x-admin-password": password },
                    body: { id: p.id, is_selected: !p.is_selected },
                  });
                  if (error || data?.error) toast({ title: "Error", description: data?.error || error?.message, variant: "destructive" });
                  else load();
                }}
                className="p-2 text-muted-foreground hover:text-primary"
                aria-label={p.is_selected ? "Deselect" : "Select"}
                title={p.is_selected ? "Deselect (game menu)" : "Set as selected in game menu"}
              >
                <Check className={`w-4 h-4 ${p.is_selected ? "text-primary" : ""}`} />
              </button>
              <button onClick={() => remove(p.id)} className="p-2 text-muted-foreground hover:text-primary" aria-label="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ---------------- GAME TAB (pause menu settings) ---------------- */
const GameTab = ({ password }: { password: string }) => {
  const [text, setText] = useState<string>(JSON.stringify(defaultGameSettings, null, 2));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase
      .from("game_settings")
      .select("data")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        if (data?.data && Object.keys(data.data as object).length > 0) {
          const merged = { ...defaultGameSettings, ...(data.data as Partial<GameSettings>) };
          setText(JSON.stringify(merged, null, 2));
        }
        setLoading(false);
      });
  }, []);

  const save = async () => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      return toast({ title: "Invalid JSON", variant: "destructive" });
    }
    setSaving(true);
    const { data, error } = await supabase.functions.invoke("admin-api?action=game-settings-update", {
      method: "POST",
      headers: { "x-admin-password": password },
      body: { data: parsed },
    });
    setSaving(false);
    if (error || data?.error) toast({ title: "Error", description: data?.error || error?.message, variant: "destructive" });
    else toast({ title: "Game settings saved" });
  };

  const reset = () => {
    if (!confirm("Reset all game settings to defaults?")) return;
    setText(JSON.stringify(defaultGameSettings, null, 2));
  };

  return (
    <div className="space-y-4 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl tracking-wider skew-text italic">/DRAEYEXGAME SETTINGS</h2>
          <p className="font-mono text-[11px] text-muted-foreground tracking-widest mt-1">
            // EDIT THE PAUSE-MENU SETTINGS JSON. CHANGES SHOW LIVE AT /draeyexgame
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={reset} className="font-display tracking-widest text-xs px-4 py-2 border border-border rounded-sm hover:border-primary transition-colors">
            RESET DEFAULTS
          </button>
          <button onClick={save} disabled={saving || loading} className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display tracking-widest text-xs px-4 py-2 rounded-sm hover:shadow-red transition-all disabled:opacity-50">
            <Save className="w-4 h-4" /> {saving ? "SAVING..." : "SAVE"}
          </button>
        </div>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={30}
        spellCheck={false}
        className="w-full bg-background border border-border rounded-sm px-3 py-2 focus:border-primary outline-none font-mono text-xs leading-relaxed"
      />
    </div>
  );
};

const inputCls = "w-full bg-background border border-border rounded-sm px-3 py-2 focus:border-primary outline-none text-sm";

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="font-mono text-[11px] tracking-widest text-muted-foreground block mb-1.5">{label}</label>
    {children}
  </div>
);

export default Admin;
