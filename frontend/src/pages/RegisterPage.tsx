import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { ThemeToggle } from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../lib/api";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to create account"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-4 sm:p-6">
      <div className="flex items-center justify-between max-w-md w-full mx-auto">
        <Link to="/">
          <BrandLogo size="sm" />
        </Link>
        <ThemeToggle />
      </div>

      <div className="max-w-md w-full mx-auto rounded-2xl border border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] p-6 sm:p-7 space-y-5 my-8">
        <div>
          <h1 className="text-xl font-semibold">Create account</h1>
          <p className="text-xs text-[#57534E] dark:text-[#9CA89C] mt-1">
            Includes Fiqhi, Hadith, Sira, Aqida, and Adab out of the box.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-lg border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium">Full Name</label>
            <input
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Abdullah Ahmed"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] bg-[#FAF8F5] dark:bg-[#0B0F0D] text-sm focus:outline-none focus:border-[#1A241A] dark:focus:border-[#8CA98C]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] bg-[#FAF8F5] dark:bg-[#0B0F0D] text-sm focus:outline-none focus:border-[#1A241A] dark:focus:border-[#8CA98C]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] bg-[#FAF8F5] dark:bg-[#0B0F0D] text-sm focus:outline-none focus:border-[#1A241A] dark:focus:border-[#8CA98C]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-lg bg-[#7A2E6F] hover:bg-[#612358] dark:bg-[#8CA98C] dark:hover:bg-[#7A9A7A] dark:text-[#0D120E] shadow-[0_4px_16px_rgba(122,46,111,0.3)] disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            {submitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-xs text-center text-[#57534E] dark:text-[#9CA89C]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#7A2E6F] dark:text-[#8CA98C] font-medium hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>

      <div className="text-center text-xs text-[#57534E] dark:text-[#9CA89C]">
        <Link to="/" className="hover:underline">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}