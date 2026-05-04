import { useEffect, useState } from "react";
import { LogOut, Trash2, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Pack {
  id: string;
  title: string;
  mc_version: string | null;
  resolution: string | null;
  downloads: number;
  file_url: string;
  image_url: string | null;
}

const PWD_KEY = "draeyex_admin_pwd";

const Admin = () => {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [packs, setPacks] = useState<Pack[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mcVersion, setMcVersion] = useState("");
  const [resolution, setResolution] = useState("");
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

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
        loadPacks();
      }
    } finally {
      setVerifying(false);
    }
  };

  const loadPacks = async () => {
    const { data } = await supabase
      .from("texture_packs")
      .select("*")
      .order("created_at", { ascending: false });
    setPacks((data as Pack[]) || []);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipFile || !title) {
      toast({ title: "Missing fields", description: "Title and ZIP file are required.", variant: "destructive" });
      return;
    }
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

      const { data, error } = await supabase.functions.invoke("admin-api?action=upload", {
        method: "POST",
        body: form,
      });
      if (error || data?.error) throw new Error(data?.error || error?.message);

      toast({ title: "Pack uploaded", description: title });
      setTitle(""); setDescription(""); setMcVersion(""); setResolution("");
      setZipFile(null); setImageFile(null);
      (document.getElementById("zip-input") as HTMLInputElement).value = "";
      const imgInput = document.getElementById("img-input") as HTMLInputElement;
      if (imgInput) imgInput.value = "";
      loadPacks();
    } catch (err: any) {
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this pack?")) return;
    const { data, error } = await supabase.functions.invoke("admin-api?action=delete", {
      method: "POST",
      headers: { "x-admin-password": password },
      body: { id },
    });
    if (error || data?.error) {
      toast({ title: "Error", description: data?.error || error?.message, variant: "destructive" });
    } else loadPacks();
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
          <form
            onSubmit={(e) => {
              e.preventDefault();
              verify(password);
            }}
            className="space-y-4"
          >
            <div>
              <label className="font-mono text-[11px] tracking-widest text-muted-foreground">PASSWORD</label>
              <input
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-sm px-3 py-2.5 focus:border-primary outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={verifying}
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
            DRAE<span className="text-primary">YEX</span> <span className="text-muted-foreground text-sm">// ADMIN</span>
          </a>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground hover:text-primary"
          >
            <LogOut className="w-4 h-4" /> SIGN OUT
          </button>
        </div>
      </header>

      <main className="container py-10 grid lg:grid-cols-2 gap-10">
        <section>
          <h2 className="font-display text-2xl tracking-wider mb-6 skew-text italic">UPLOAD PACK</h2>
          <form onSubmit={handleUpload} className="space-y-4 bg-card border border-border rounded-sm p-6">
            <Field label="TITLE *">
              <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={100} className={inputCls} />
            </Field>
            <Field label="DESCRIPTION">
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} rows={3} className={inputCls} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="MC VERSION">
                <input value={mcVersion} onChange={(e) => setMcVersion(e.target.value)} placeholder="1.8.9" className={inputCls} />
              </Field>
              <Field label="RESOLUTION">
                <input value={resolution} onChange={(e) => setResolution(e.target.value)} placeholder="32x" className={inputCls} />
              </Field>
            </div>
            <Field label="TEXTURE PACK ZIP *">
              <input id="zip-input" type="file" accept=".zip" required onChange={(e) => setZipFile(e.target.files?.[0] || null)} className={inputCls} />
            </Field>
            <Field label="PREVIEW IMAGE">
              <input id="img-input" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className={inputCls} />
            </Field>
            <button
              type="submit"
              disabled={uploading}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-display tracking-widest py-3 rounded-sm hover:shadow-red transition-all disabled:opacity-50"
            >
              <Upload className="w-4 h-4" />
              {uploading ? "UPLOADING..." : "UPLOAD PACK"}
            </button>
          </form>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wider mb-6 skew-text italic">EXISTING PACKS ({packs.length})</h2>
          <div className="space-y-3">
            {packs.length === 0 && (
              <p className="font-mono text-sm text-muted-foreground">// NO PACKS YET</p>
            )}
            {packs.map((p) => (
              <div key={p.id} className="bg-card border border-border rounded-sm p-4 flex items-center gap-4">
                {p.image_url && <img src={p.image_url} alt={p.title} className="w-16 h-16 object-cover rounded-sm" />}
                <div className="flex-1 min-w-0">
                  <p className="font-display tracking-wider truncate">{p.title}</p>
                  <p className="font-mono text-[11px] text-muted-foreground tracking-widest">
                    {p.resolution || "—"} · {p.mc_version || "—"} · {p.downloads} DLs
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="p-2 text-muted-foreground hover:text-primary"
                  aria-label="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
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
