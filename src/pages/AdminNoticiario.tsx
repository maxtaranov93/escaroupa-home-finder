import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, LogOut, Newspaper, ExternalLink, Pencil, Check, X, ArrowUp, ArrowDown } from "lucide-react";
import favaDoLarLogo from "@/assets/fava-do-lar-logo.svg";

interface Video {
  id: string;
  youtube_url: string;
  title: string | null;
  description: string | null;
  created_at: string;
  sort_order: number;
}

function extractVideoId(url: string): string | null {
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) return shortsMatch[1];
  const regularMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([a-zA-Z0-9_-]+)/);
  if (regularMatch) return regularMatch[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
  return null;
}

const AdminNoticiario = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editUrl, setEditUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/login");
        return;
      }
    };
    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) navigate("/login");
    });

    fetchVideos();
    return () => subscription.unsubscribe();
  }, [navigate]);

  const fetchVideos = async () => {
    const { data } = await supabase
      .from("videos")
      .select("*")
      .order("sort_order", { ascending: true });
    if (data) setVideos(data);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = youtubeUrl.trim();
    if (!trimmedUrl) return;

    const videoId = extractVideoId(trimmedUrl);
    if (!videoId) {
      toast({ title: "Link inválido", description: "Insira um link válido do YouTube.", variant: "destructive" });
      return;
    }

    setLoading(true);
    const minOrder = videos.length > 0 ? Math.min(...videos.map((v) => v.sort_order)) : 1;
    const { error } = await supabase.from("videos").insert({
      youtube_url: trimmedUrl,
      title: title.trim() || null,
      description: description.trim() || null,
      sort_order: minOrder - 1,
    });

    if (error) {
      toast({ title: "Erro", description: "Não foi possível adicionar o vídeo.", variant: "destructive" });
    } else {
      toast({ title: "Vídeo adicionado!", description: "O vídeo já está visível no Noticiário." });
      setYoutubeUrl("");
      setTitle("");
      setDescription("");
      fetchVideos();
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    const { error } = await supabase.from("videos").delete().eq("id", id);
    if (error) {
      toast({ title: "Erro", description: "Não foi possível apagar o vídeo.", variant: "destructive" });
    } else {
      toast({ title: "Vídeo apagado" });
      setVideos((prev) => prev.filter((v) => v.id !== id));
    }
    setDeleting(null);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const startEdit = (video: Video) => {
    setEditingId(video.id);
    setEditTitle(video.title || "");
    setEditDescription(video.description || "");
    setEditUrl(video.youtube_url);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
    setEditUrl("");
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;
    setSaving(true);
    const { error } = await supabase
      .from("videos")
      .update({
        title: editTitle.trim() || null,
        description: editDescription.trim() || null,
        youtube_url: editUrl.trim(),
      })
      .eq("id", editingId);

    if (error) {
      toast({ title: "Erro", description: "Não foi possível guardar.", variant: "destructive" });
    } else {
      toast({ title: "Vídeo atualizado!" });
      cancelEdit();
      fetchVideos();
    }
    setSaving(false);
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= videos.length) return;
    const a = videos[index];
    const b = videos[target];
    // Optimistic swap
    const newList = [...videos];
    newList[index] = { ...b, sort_order: a.sort_order };
    newList[target] = { ...a, sort_order: b.sort_order };
    setVideos(newList);
    const [r1, r2] = await Promise.all([
      supabase.from("videos").update({ sort_order: b.sort_order }).eq("id", a.id),
      supabase.from("videos").update({ sort_order: a.sort_order }).eq("id", b.id),
    ]);
    if (r1.error || r2.error) {
      toast({ title: "Erro", description: "Não foi possível reordenar.", variant: "destructive" });
      fetchVideos();
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-navy">
        <div className="container mx-auto px-6 flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <img src={favaDoLarLogo} alt="Fava do Lar" className="h-10 brightness-0 invert" />
            <span className="text-cream/60 text-sm hidden sm:block">Gestão de Noticiário</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-cream/70 hover:text-cream" onClick={() => navigate("/admin/imoveis")}>
              Imóveis
            </Button>
            <Button variant="ghost" size="sm" className="text-cream/70 hover:text-cream" onClick={() => window.open("/noticiario", "_blank")}>
              <ExternalLink size={16} className="mr-1" />
              Ver Página
            </Button>
            <Button variant="ghost" size="sm" className="text-cream/70 hover:text-cream" onClick={handleLogout}>
              <LogOut size={16} className="mr-1" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-10">
        {/* Add Form */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
              <Plus className="text-gold" size={20} />
            </div>
            <h2 className="font-sans text-2xl text-navy font-bold">Adicionar Vídeo</h2>
          </div>

          <form onSubmit={handleAdd} className="bg-background rounded-xl border border-border/20 p-6 shadow-sm space-y-4">
            <div>
              <Label htmlFor="url" className="text-foreground">Link do YouTube</Label>
              <Input
                id="url"
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://youtube.com/shorts/..."
                required
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="title" className="text-foreground">Título</Label>
              <Input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Noticiário FAVA do Lar – Portimão"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="desc" className="text-foreground">Descrição (opcional)</Label>
              <div className="mt-1">
                <RichTextEditor
                  value={description}
                  onChange={setDescription}
                  placeholder="Breve descrição do vídeo..."
                />
              </div>
            </div>
            <Button type="submit" variant="navy" size="lg" disabled={loading}>
              {loading ? "A adicionar..." : "Adicionar Vídeo"}
            </Button>
          </form>
        </div>

        {/* Videos List */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
              <Newspaper className="text-gold" size={20} />
            </div>
            <h2 className="font-sans text-2xl text-navy font-bold">Vídeos Publicados ({videos.length})</h2>
          </div>

          {videos.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Newspaper size={48} className="mx-auto mb-4 opacity-50" />
              <p>Ainda não há vídeos publicados.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {videos.map((video, index) => {
                const videoId = extractVideoId(video.youtube_url);
                const isEditing = editingId === video.id;

                if (isEditing) {
                  return (
                    <div key={video.id} className="bg-background rounded-xl border-2 border-gold/40 p-5 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gold uppercase tracking-wider">A editar</span>
                        <Button variant="ghost" size="icon" onClick={cancelEdit} className="text-muted-foreground">
                          <X size={18} />
                        </Button>
                      </div>
                      <div>
                        <Label className="text-foreground">Link do YouTube</Label>
                        <Input value={editUrl} onChange={(e) => setEditUrl(e.target.value)} className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-foreground">Título</Label>
                        <Input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-foreground">Descrição</Label>
                        <div className="mt-1">
                          <RichTextEditor value={editDescription} onChange={setEditDescription} placeholder="Descrição..." />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={handleSaveEdit} disabled={saving} className="bg-navy text-cream hover:bg-navy-light">
                          <Check size={16} className="mr-1" />
                          {saving ? "A guardar..." : "Guardar"}
                        </Button>
                        <Button variant="ghost" onClick={cancelEdit}>Cancelar</Button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={video.id}
                    className="bg-background rounded-xl border border-border/20 p-4 shadow-sm flex items-center gap-4"
                  >
                    {videoId && (
                      <img
                        src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
                        alt={video.title || video.description || "Vídeo"}
                        className="w-24 h-16 object-cover rounded-lg shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      {video.title && (
                        <p className="text-foreground font-bold truncate">{video.title}</p>
                      )}
                      {video.description && (
                        <div className="text-foreground/70 text-sm truncate mt-0.5" dangerouslySetInnerHTML={{ __html: video.description }} />
                      )}
                      <p className="text-muted-foreground text-xs mt-1 truncate">{video.youtube_url}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        {new Date(video.created_at).toLocaleDateString("pt-PT")}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <div className="flex flex-col gap-0.5 mr-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-foreground/60 hover:text-foreground disabled:opacity-30"
                          onClick={() => handleMove(index, -1)}
                          disabled={index === 0}
                          title="Subir"
                        >
                          <ArrowUp size={14} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-foreground/60 hover:text-foreground disabled:opacity-30"
                          onClick={() => handleMove(index, 1)}
                          disabled={index === videos.length - 1}
                          title="Descer"
                        >
                          <ArrowDown size={14} />
                        </Button>
                      </div>
                      <Button variant="ghost" size="icon" className="text-foreground/60 hover:text-foreground" onClick={() => startEdit(video)}>
                        <Pencil size={16} />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(video.id)} disabled={deleting === video.id}>
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminNoticiario;
