import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Lock } from "lucide-react";
import favaDoLarLogo from "@/assets/fava-do-lar-logo.svg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      toast({
        title: "Erro no login",
        description: error.message === "Invalid login credentials"
          ? "Email ou password incorretos."
          : error.message,
        variant: "destructive",
      });
    } else {
      navigate("/admin/noticiario");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <img src={favaDoLarLogo} alt="Fava do Lar" className="h-12 mx-auto mb-8 brightness-0 invert" />
          <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
            <Lock className="text-gold" size={28} />
          </div>
          <h1 className="font-sans text-2xl text-cream font-bold">Área Reservada</h1>
          <p className="text-cream/60 mt-2">Acesso exclusivo para gestão de conteúdos.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <Label htmlFor="email" className="text-cream/80">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-navy-light border-cream/20 text-cream placeholder:text-cream/40 focus:border-gold"
              placeholder="email@exemplo.com"
            />
          </div>
          <div>
            <Label htmlFor="password" className="text-cream/80">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-navy-light border-cream/20 text-cream placeholder:text-cream/40 focus:border-gold"
              placeholder="••••••••"
            />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? "A entrar..." : "Entrar"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
