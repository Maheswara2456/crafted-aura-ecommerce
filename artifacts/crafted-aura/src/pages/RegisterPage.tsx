import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useRegister } from "@workspace/api-client-react";
import { setToken } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export default function RegisterPage() {
  const [, navigate] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  const register = useRegister();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    register.mutate({ data: { name, email, password } }, {
      onSuccess: (data: any) => {
        setToken(data.token);
        toast({ title: "Account created!", description: `Welcome to CraftedAura, ${data.user.name}!` });
        navigate("/");
      },
      onError: () => {
        toast({ title: "Registration failed", description: "Email may already be in use", variant: "destructive" });
      },
    });
  }

  return (
    <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md fade-in">
        <div className="text-center mb-10">
          <h1 className="font-serif text-4xl font-bold text-[#2C2416] mb-2">Create Account</h1>
          <p className="font-sans text-sm text-[#6B5A3E]">Join the CraftedAura community</p>
        </div>

        <div className="bg-[#F5F0E8] rounded-3xl p-8 shadow-md">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="font-sans text-xs font-medium text-[#2C2416] uppercase tracking-wider mb-2 block">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] placeholder-[#6B5A3E] outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>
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
                placeholder="Min. 8 characters"
                required
                minLength={6}
                className="w-full px-4 py-3 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] placeholder-[#6B5A3E] outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={register.isPending}
              className="w-full bg-primary text-white font-sans font-semibold py-3.5 rounded-xl hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-60"
            >
              {register.isPending ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="font-sans text-sm text-[#6B5A3E]">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-medium hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
