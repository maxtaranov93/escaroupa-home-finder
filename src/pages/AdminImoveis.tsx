import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Copy, LogOut, Trash2, Upload, Home, Newspaper, X, Pencil } from "lucide-react";
import { PROPERTY_TYPES } from "@/lib/propertyTypes";
import favaDoLarLogo from "@/assets/fava-do-lar-logo.svg";

type Photo = { path: string; url: string };
interface Property {
  id: string;
  title: string;
  description: string | null;
  price: string | null;
  location: string | null;
  typology: string | null;
  area: string | null;
  bedrooms: string | null;
  bathrooms: string | null;
  remax_url: string | null;
  property_type: string | null;
  photos: Photo[];
  created_at: string;
}

const BUCKET = "property-photos";
const TEN_YEARS = 60 * 60 * 24 * 365 * 10;
const empty = { title: "", property_type: "", description: "", price: "", location: "", typology: "", area: "", bathrooms: "", remax_url: "" };
type Form = typeof empty;

const AdminImoveis = () => {
  const [items, setItems] = useState<Property[]>([]);
  const [form, setForm] = useState<Form>(empty);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate("/login");
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => { if (!s) navigate("/login"); });
    load();
    return () => subscription.unsubscribe();
  }, [navigate]);

  const load = async () => {
    const { data } = await supabase.from("properties").select("*").order("created_at", { ascending: false });
    if (data) setItems(data as unknown as Property[]);
  };

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    const added: Photo[] = [];
    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
      if (error) { toast({ title: "Erro no upload", description: file.name, variant: "destructive" }); continue; }
      const { data } = await supabase.storage.from(BUCKET).createSignedUrl(path, TEN_YEARS);
      if (data?.signedUrl) added.push({ path, url: data.signedUrl });
    }
    setPhotos((p) => [...p, ...added]);
    setUploading(false);
  };

  const removePhoto = async (path: string) => {
    setPhotos((p) => p.filter((x) => x.path !== path));
    await supabase.storage.from(BUCKET).remove([path]);
  };

  const reset = () => { setForm(empty); setPhotos([]); setEditingId(null); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    const payload = {
      ...Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim() || null])),
      title: form.title.trim(),
      photos,
    };
    const { error } = editingId
      ? await supabase.from("properties").update(payload).eq("id", editingId)
      : await supabase.from("properties").insert(payload);
    setSaving(false);
    if (error) { toast({ title: "Erro", description: "Não foi possível guardar.", variant: "destructive" }); return; }
    toast({ title: editingId ? "Imóvel atualizado!" : "Imóvel criado!" });
    reset();
    load();
  };

  const startEdit = (p: Property) => {
    setEditingId(p.id);
    setForm({
      title: p.title, property_type: p.property_type || "", description: p.description || "", price: p.price || "", location: p.location || "",
      typology: p.typology || "", area: p.area || "", bathrooms: p.bathrooms || "",
      remax_url: p.remax_url || "",
    });
    setPhotos(p.photos || []);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (p: Property) => {
    if (!confirm(`Apagar "${p.title}"?`)) return;
    const { error } = await supabase.from("properties").delete().eq("id", p.id);
    if (error) { toast({ title: "Erro", variant: "destructive" }); return; }
    if (p.photos?.length) await supabase.storage.from(BUCKET).remove(p.photos.map((x) => x.path));
    setItems((l) => l.filter((x) => x.id !== p.id));
  };

  const buildText = (p: Property) => {
    const lines = [
      p.title,
      [p.property_type, p.typology, p.location].filter(Boolean).join(" · "),
      p.price && `Preço: ${p.price}`,
      p.area && `Área: ${p.area}`,
      p.bathrooms && `${p.bathrooms} WC`,
      p.description && `\n${p.description}`,
      `\nVer imóvel: ${siteUrl(p)}`,
      `\nFotografias:\n${(p.photos || []).map((x, i) => `${i + 1}. ${x.url}`).join("\n")}`,
    ];
    return lines.filter(Boolean).join("\n");
  };

  const siteUrl = (p: Property) => `${window.location.origin}/imoveis/${p.id}`;

  const copy = async (text: string, msg: string) => {
    await navigator.clipboard.writeText(text);
    toast({ title: msg });
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy">
        <div className="container mx-auto px-6 flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <img src={favaDoLarLogo} alt="Fava do Lar" className="h-10 brightness-0 invert" />
            <span className="text-cream/60 text-sm hidden sm:block">Gestão de Imóveis</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-cream/70 hover:text-cream" onClick={() => navigate("/admin/noticiario")}>
              <Newspaper size={16} className="mr-1" /> Noticiário
            </Button>
            <Button variant="ghost" size="sm" className="text-cream/70 hover:text-cream" onClick={async () => { await supabase.auth.signOut(); navigate("/login"); }}>
              <LogOut size={16} className="mr-1" /> Sair
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-10">
        <div className="max-w-2xl mx-auto mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center"><Home className="text-gold" size={20} /></div>
            <h2 className="font-sans text-2xl text-navy font-bold">{editingId ? "Editar Imóvel" : "Novo Imóvel"}</h2>
          </div>

          <form onSubmit={handleSave} className="bg-background rounded-xl border border-border/20 p-6 shadow-sm space-y-4">
            <div><Label>Título *</Label><Input value={form.title} onChange={set("title")} required className="mt-1" placeholder="Ex: Moradia T3 com piscina" /></div>
            <div><Label>Tipo de imóvel</Label>
              <select value={form.property_type} onChange={set("property_type")} className="mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">Escolher...</option>
                {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div><Label>Descrição</Label><Textarea value={form.description} onChange={set("description")} rows={5} className="mt-1" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Preço</Label><Input value={form.price} onChange={set("price")} className="mt-1" placeholder="350.000 €" /></div>
              <div><Label>Localização</Label><Input value={form.location} onChange={set("location")} className="mt-1" placeholder="Portimão" /></div>
              <div><Label>Tipologia</Label><Input value={form.typology} onChange={set("typology")} className="mt-1" placeholder="T3" /></div>
              <div><Label>Área</Label><Input value={form.area} onChange={set("area")} className="mt-1" placeholder="150 m²" /></div>
              <div><Label>Casas de banho</Label><Input value={form.bathrooms} onChange={set("bathrooms")} className="mt-1" /></div>
            </div>
            <div><Label>Link Remax original</Label><Input value={form.remax_url} onChange={set("remax_url")} className="mt-1" placeholder="https://remax.pt/..." /></div>

            <div>
              <Label>Fotografias</Label>
              <label className="mt-1 flex items-center justify-center gap-2 border-2 border-dashed border-border rounded-lg p-6 cursor-pointer hover:bg-muted/40 text-muted-foreground">
                <Upload size={18} /> {uploading ? "A carregar..." : "Clique para escolher fotografias"}
                <input type="file" accept="image/*" multiple className="hidden" disabled={uploading}
                  onChange={(e) => { handleFiles(e.target.files); e.target.value = ""; }} />
              </label>
              {photos.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-3">
                  {photos.map((ph) => (
                    <div key={ph.path} className="relative group">
                      <img src={ph.url} alt="" className="w-full aspect-square object-cover rounded-md" />
                      <button type="button" onClick={() => removePhoto(ph.path)}
                        className="absolute top-1 right-1 bg-background/90 text-destructive rounded-full p-1"><X size={14} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Button type="submit" variant="navy" size="lg" disabled={saving || uploading}>
                {saving ? "A guardar..." : editingId ? "Guardar alterações" : "Criar Imóvel"}
              </Button>
              {editingId && <Button type="button" variant="ghost" onClick={reset}>Cancelar</Button>}
            </div>
          </form>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="font-sans text-2xl text-navy font-bold mb-6">Imóveis ({items.length})</h2>
          {items.length === 0 ? (
            <p className="text-center py-16 text-muted-foreground">Ainda não há imóveis.</p>
          ) : (
            <div className="space-y-4">
              {items.map((p) => (
                <div key={p.id} className="bg-background rounded-xl border border-border/20 p-4 shadow-sm flex gap-4 items-center">
                  {p.photos?.[0] && <img src={p.photos[0].url} alt="" className="w-24 h-20 object-cover rounded-lg shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-foreground truncate">{p.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{[p.property_type, p.typology, p.location, p.price].filter(Boolean).join(" · ")}</p>
                    <p className="text-xs text-muted-foreground mt-1">{p.photos?.length || 0} fotografias</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-1 shrink-0">
                    <Button size="sm" variant="navy" onClick={() => copy(buildText(p), "Texto e links copiados!")}>
                      <Copy size={14} className="mr-1" /> Copiar tudo
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => copy((p.photos || []).map((x) => x.url).join("\n"), "Links das fotos copiados!")}>
                      Só links
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => copy(siteUrl(p), "Link do imóvel copiado!")}>
                      Link do site
                    </Button>
                    <div className="flex">
                      <Button size="icon" variant="ghost" onClick={() => startEdit(p)}><Pencil size={16} /></Button>
                      <Button size="icon" variant="ghost" className="text-destructive" onClick={() => handleDelete(p)}><Trash2 size={16} /></Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminImoveis;
