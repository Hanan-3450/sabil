import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  FileText,
  Headphones,
  Layers,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import { BrandLogo } from "../components/BrandLogo";
import { ThemeToggle } from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";

const CORE_CATEGORIES = [
  { name: "Fiqhi", ar: "الفقه", desc: "Worship & daily rulings" },
  { name: "Hadith", ar: "الحديث", desc: "Prophetic narrations" },
  { name: "Sira", ar: "السيرة", desc: "Prophetic biography" },
  { name: "Aqida", ar: "العقيدة", desc: "Core Islamic creed" },
  { name: "Adab", ar: "الأدب", desc: "Manners & character" },
];

export function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Ambient Emerald & Gold Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 h-96 w-96 rounded-full bg-[#0F5C4C]/15 dark:bg-[#2BB896]/15 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/4 -right-24 h-96 w-96 rounded-full bg-[#B88A3E]/15 dark:bg-[#E2B96F]/15 blur-3xl -z-10"
      />

      {/* Frosted Glass Navbar */}
      <header className="sticky top-0 z-20 glass-panel border-x-0 border-t-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link to="/">
            <BrandLogo size="sm" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            {user ? (
              <Link to="/dashboard" className="sparkle-btn px-4 py-2 text-xs sm:text-sm">
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#4E635E] dark:text-[#94ACA6] hover:text-[#0F5C4C] dark:hover:text-[#E2B96F] transition-colors"
                >
                  Sign in
                </Link>
                <Link to="/register" className="sparkle-btn px-3.5 sm:px-4 py-2 text-xs sm:text-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-18 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#B88A3E]/12 dark:bg-[#E2B96F]/15 text-[#8F6826] dark:text-[#E2B96F] border border-[#B88A3E]/30 dark:border-[#E2B96F]/30 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                Islamic Ders Study Workspace
              </span>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug">
                Your Kitab, audio lessons, and notes in{" "}
                <span className="bg-gradient-to-r from-[#0F5C4C] via-[#1B8A73] to-[#B88A3E] dark:from-[#2BB896] dark:via-[#7CE3C8] dark:to-[#E2B96F] bg-clip-text text-transparent">
                  one quiet space.
                </span>
              </h1>

              <p className="text-base text-[#4E635E] dark:text-[#94ACA6] leading-relaxed max-w-xl">
                Upload your study PDFs and audio lectures, pin your last page, and keep clear notes for every ders.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to={user ? "/dashboard" : "/register"}
                  className="sparkle-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                  <span>{user ? "Open Dashboard" : "Start Studying"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {!user && (
                  <Link
                    to="/login"
                    className="glass-panel px-5 py-2.5 rounded-xl text-sm font-medium text-[#0F5C4C] dark:text-[#2BB896] hover:border-[#0F5C4C]/40 dark:hover:border-[#2BB896]/45 transition-all"
                  >
                    Sign in
                  </Link>
                )}
              </div>
            </div>

            {/* Study Preview Card */}
            <div className="lg:col-span-5">
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#0F5C4C]/12 dark:border-[#E2B96F]/15 pb-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#0F5C4C] dark:text-[#2BB896]">
                      Hadith · Riyad al-Salihin
                    </p>
                    <p className="text-sm font-semibold mt-0.5">
                      Kitab Study Session
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-[#B88A3E]/15 dark:bg-[#E2B96F]/18 text-[#8F6826] dark:text-[#E2B96F] border border-[#B88A3E]/25 font-medium">
                    <Bookmark className="w-3 h-3" />
                    Page 24
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-[#0F5C4C]/12 dark:border-white/10 bg-white/55 dark:bg-white/5 px-3 py-2 text-xs">
                    <span className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F5C4C] dark:text-[#2BB896]" />
                      Ders 01 — Sincerity of Intention
                    </span>
                    <span className="text-[#4E635E] dark:text-[#94ACA6]">
                      Finished
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-[#0F5C4C]/35 dark:border-[#2BB896]/40 bg-gradient-to-r from-[#0F5C4C]/10 to-[#B88A3E]/10 dark:from-[#2BB896]/18 dark:to-[#E2B96F]/12 px-3 py-2 text-xs">
                    <span className="flex items-center gap-2 font-medium">
                      <Headphones className="w-3.5 h-3.5 text-[#0F5C4C] dark:text-[#2BB896]" />
                      Ders 02 — Patience & Steadfastness
                    </span>
                    <span className="text-[#0F5C4C] dark:text-[#2BB896] font-semibold">
                      Playing
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#0F5C4C]/12 dark:border-white/10 bg-white/55 dark:bg-white/5 p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#8F6826] dark:text-[#E2B96F]">
                    <FileText className="w-3 h-3" />
                    <span>Saved Note · Ders 02</span>
                  </div>
                  <p className="text-xs text-[#4E635E] dark:text-[#94ACA6] leading-relaxed">
                    Three levels of sabr mentioned in the commentary; revisit Hadith #27.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Feature Cards */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0F5C4C]/10 dark:bg-[#2BB896]/15 border border-[#0F5C4C]/20 dark:border-[#2BB896]/30 flex items-center justify-center">
                <Layers className="w-5 h-5 text-[#0F5C4C] dark:text-[#2BB896]" />
              </div>
              <h2 className="font-semibold text-base">Organized Library</h2>
              <p className="text-xs text-[#4E635E] dark:text-[#94ACA6] leading-relaxed">
                Group Kitabs by Islamic science or add your own categories anytime.
              </p>
            </div>

            <div className="glass-card p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#B88A3E]/12 dark:bg-[#E2B96F]/15 border border-[#B88A3E]/25 dark:border-[#E2B96F]/30 flex items-center justify-center">
                <Headphones className="w-5 h-5 text-[#8F6826] dark:text-[#E2B96F]" />
              </div>
              <h2 className="font-semibold text-base">PDF & Audio Together</h2>
              <p className="text-xs text-[#4E635E] dark:text-[#94ACA6] leading-relaxed">
                Pin your last PDF page and mark each audio track Finished or Not Finished.
              </p>
            </div>

            <div className="glass-card p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0F5C4C]/10 dark:bg-[#2BB896]/15 border border-[#0F5C4C]/20 dark:border-[#2BB896]/30 flex items-center justify-center">
                <NotebookPen className="w-5 h-5 text-[#0F5C4C] dark:text-[#2BB896]" />
              </div>
              <h2 className="font-semibold text-base">Notes per Ders</h2>
              <p className="text-xs text-[#4E635E] dark:text-[#94ACA6] leading-relaxed">
                Save notes for every lesson, cleanly tagged by Category and Kitab.
              </p>
            </div>
          </div>
        </section>

        {/* 5 Included Sciences */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-14">
          <h2 className="text-base font-semibold mb-3">
            Default Study Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {CORE_CATEGORIES.map((item) => (
              <div
                key={item.name}
                className="glass-card p-4 space-y-1 hover:border-[#0F5C4C]/40 dark:hover:border-[#E2B96F]/45"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm">{item.name}</span>
                  <span className="font-arabic text-lg text-[#8F6826] dark:text-[#E2B96F]">
                    {item.ar}
                  </span>
                </div>
                <p className="text-xs text-[#4E635E] dark:text-[#94ACA6]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="glass-panel border-x-0 border-b-0 py-5 px-4 text-center text-xs text-[#4E635E] dark:text-[#94ACA6]">
        سَبِيل · Sabil Islamic Ders Learning Platform
      </footer>
    </div>
  );
}
