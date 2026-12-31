
"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-8 bg-[#f5e8dc] relative overflow-hidden">

      <div className="absolute w-96 h-96 bg-[#dfc3ae]/30 rounded-full blur-3xl -top-40 -left-40" />
      <div className="absolute w-96 h-96 bg-[#b9957f]/20 rounded-full blur-3xl -bottom-40 -right-40" />

      <div className="relative w-full max-w-[450px] bg-[#fffdfb]/90 backdrop-blur-xl border border-white/80 rounded-[24px] px-7 sm:px-10 py-8 shadow-[0_20px_60px_rgba(70,43,32,0.10)]">

        <div className="text-center mb-7">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#967464] mb-3">
            JENZI · Collection
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#38231e]">
            Welcome Back
          </h1>

          <p className="text-sm text-[#927c71] mt-2">
            Sign in to explore timeless elegance.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">

          <div>
            <label className="block text-[11px] tracking-wide text-[#594038] mb-1.5">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full h-[46px] px-4 rounded-lg border border-[#e5d6ca] bg-white text-[#38231e] text-sm placeholder:text-[#ad9b90] outline-none focus:border-[#805849] focus:ring-2 focus:ring-[#805849]/10"
            />
          </div>

          <div>
            <label className="block text-[11px] tracking-wide text-[#594038] mb-1.5">
              PASSWORD
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full h-[46px] px-4 pr-11 rounded-lg border border-[#e5d6ca] bg-white text-[#38231e] text-sm placeholder:text-[#ad9b90] outline-none focus:border-[#805849] focus:ring-2 focus:ring-[#805849]/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#987b6d]"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-700 bg-red-50 p-2 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group w-full h-[48px] mt-2 rounded-lg bg-[#38231e] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#53372e] transition-all duration-300 disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
            {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
          </button>

        </form>

        <div className="mt-5 pt-4 border-t border-[#eadfd6] text-center">
          <p className="text-sm text-[#927c71]">
            Don't have an account?{" "}
            <Link href="/signup" className="text-[#38231e] font-semibold hover:underline">
              Create Account
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}
