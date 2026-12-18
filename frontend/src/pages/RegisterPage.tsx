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
    <div className="min-h-screen flex flex-col justify-between p-4 sm:p-6 relative overflow-x-hidden">
      {/* Ambient Emerald & Gold Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 h-96 w-96 rounded-full bg-[#0F5C4C]/15 dark:bg-[#2BB896]/15 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 -right-24 h-96 w-96 rounded-full bg-[#B88A3E]/15 dark:bg-[#E2B96F]/15 blur-3xl -z-10"
      />

      <div className="flex items-center justify-between max-w-md w-full mx-auto">
        <Link to="/">
          <BrandLogo size="sm" />
        </Link>
        <ThemeToggle />
      </div>

      <div className="max-w-md w-full mx-auto glass-card p-6 sm:p-7 space-y-5 my-8">
        <div>
          <h1 className="text-xl font-semibold">Create account</h1>
          <p className="text-xs text-[#4E635E] dark:text-[#94ACA6] mt-1">
            Includes Fiqhi, Hadith, Sira, Aqida, and Adab out of the box.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl border border-red-200/80 dark:border-red-900/50 bg-red-50/80 dark:bg-red-950/35 backdrop-blur-sm text-xs text-red-700 dark:text-red-300">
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
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F5C4C]/15 dark:border-[#E2B96F]/20 bg-white/65 dark:bg-white/5 backdrop-blur-md text-sm transition-colors focus:outline-none focus:border-[#0F5C4C] dark:focus:border-[#2BB896]"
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
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F5C4C]/15 dark:border-[#E2B96F]/20 bg-white/65 dark:bg-white/5 backdrop-blur-md text-sm transition-colors focus:outline-none focus:border-[#0F5C4C] dark:focus:border-[#2BB896]"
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
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F5C4C]/15 dark:border-[#E2B96F]/20 bg-white/65 dark:bg-white/5 backdrop-blur-md text-sm transition-colors focus:outline-none focus:border-[#0F5C4C] dark:focus:border-[#2BB896]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="sparkle-btn w-full py-2.5 text-sm disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-xs text-center text-[#4E635E] dark:text-[#94ACA6]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#0F5C4C] dark:text-[#2BB896] font-medium hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>

      <div className="text-center text-xs text-[#4E635E] dark:text-[#94ACA6]">
        <Link to="/" className="hover:text-[#0F5C4C] dark:hover:text-[#E2B96F] transition-colors">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
