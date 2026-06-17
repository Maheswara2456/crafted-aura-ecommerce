import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useLogin } from "@workspace/api-client-react";
import { setToken } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import heroImg from "@assets/ChatGPT_Image_Jun_18,_2026,_03_37_48_AM_1781734080968.png";

export default function LoginPage() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  const login = useLogin();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login.mutate({ data: { email, password } }, {
      onSuccess: (data: any) => {
        setToken(data.token);
        toast({ title: "Welcome back!" });
        navigate("/");
      },
      onError: () => {
        toast({ title: "Login failed", description: "Invalid email or password", variant: "destructive" });
      },
    });
  }

  return (
    <div className="min-h-screen bg-[#DDE6D0] flex">
      {/* Left: Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md fade-in">
          <div className="text-center mb-10">
            <h1 className="font-serif text-4xl font-bold text-[#2C2416] mb-2">Welcome Back</h1>
            <p className="font-sans text-sm text-[#6B5A3E]">Sign in to your CraftedAura account</p>
          </div>

          <div className="bg-[#F5F0E8] rounded-3xl p-8 shadow-md">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="font-sans text-xs font-medium text-[#2C2416] uppercase tracking-wider mb-2 block">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] placeholder-[#6B5A3E] outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                />
              </div>
              <div>
                <label className="font-sans text-xs font-medium text-[#2C2416] uppercase tracking-wider mb-2 block">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] placeholder-[#6B5A3E] outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={login.isPending}
                className="w-full bg-primary text-white font-sans font-semibold py-3.5 rounded-xl hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-60 mt-2"
              >
                {login.isPending ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="font-sans text-sm text-[#6B5A3E]">
                Don't have an account?{" "}
                <Link href="/register" className="text-primary font-medium hover:underline">Create one</Link>
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="font-sans text-xs text-[#6B5A3E]">
              Admin demo: <span className="font-medium">admin@craftedaura.com</span> / <span className="font-medium">admin123</span>
            </p>
          </div>
        </div>
      </div>

      {/* Right: Image */}
      <div className="hidden lg:block flex-1 relative overflow-hidden">
        <img src={heroImg} alt="CraftedAura" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#2C2416]/30 flex items-end p-12">
          <div>
            <h2 className="font-serif text-4xl font-bold text-white mb-3">Crafted with Care.</h2>
            <p className="font-sans text-base text-white/80">Handcrafted furniture and décor that bring timeless beauty to your home.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
