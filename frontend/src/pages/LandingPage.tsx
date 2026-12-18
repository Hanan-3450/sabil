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
      {/* Decorative Glowing Sage & Plum Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 h-96 w-96 rounded-full bg-[#8CA98C]/35 dark:bg-[#8CA98C]/20 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/4 -right-24 h-96 w-96 rounded-full bg-[#7A2E6F]/22 dark:bg-[#7A2E6F]/35 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#8CA98C]/25 dark:bg-[#7A2E6F]/20 blur-3xl -z-10"
      />

      {/* Frosted Glass Navbar */}
      <header className="sticky top-0 z-20 border-b border-[#8CA98C]/35 dark:border-[#8CA98C]/20 bg-white/60 dark:bg-[#141C16]/60 backdrop-blur-xl shadow-[0_4px_24px_rgba(122,46,111,0.05)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link to="/">
            <BrandLogo size="sm" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            {user ? (
              <Link
                to="/dashboard"
                className="sparkle-btn px-4 py-2 text-xs sm:text-sm"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#465446] dark:text-[#A3B5A3] hover:text-[#7A2E6F] dark:hover:text-[#8CA98C] transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="sparkle-btn px-3.5 sm:px-4 py-2 text-xs sm:text-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero: Clean 2-Column Glass Layout */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-18 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#8CA98C]/25 dark:bg-[#7A2E6F]/30 text-[#7A2E6F] dark:text-[#8CA98C] border border-[#7A2E6F]/25 dark:border-[#8CA98C]/35 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                <Sparkles className="w-3.5 h-3.5 text-[#7A2E6F] dark:text-[#8CA98C]" />
                Islamic Ders Study Workspace
              </span>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug text-[#1A241A] dark:text-[#F3F6F3]">
                Your Kitab, audio lessons, and notes in{" "}
                <span className="bg-gradient-to-r from-[#7A2E6F] via-[#9B3D8D] to-[#5F825F] dark:from-[#8CA98C] dark:via-[#D68ACB] dark:to-[#8CA98C] bg-clip-text text-transparent">
                  one quiet space.
                </span>
              </h1>

              <p className="text-base text-[#465446] dark:text-[#A3B5A3] leading-relaxed max-w-xl">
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
                    className="px-5 py-2.5 rounded-xl border border-[#8CA98C]/45 dark:border-[#8CA98C]/30 bg-white/65 dark:bg-[#141C16]/60 backdrop-blur-xl shadow-[0_8px_24px_rgba(122,46,111,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] hover:border-[#7A2E6F]/50 hover:bg-[#8CA98C]/15 dark:hover:bg-[#7A2E6F]/20 text-sm font-medium text-[#7A2E6F] dark:text-[#8CA98C] transition-all"
                  >
                    Sign in
                  </Link>
                )}
              </div>
            </div>

            {/* Realistic Sparkling Glass Study Preview Card */}
            <div className="lg:col-span-5">
              <div className="glass-card p-5 space-y-4 ring-1 ring-[#7A2E6F]/15 dark:ring-[#8CA98C]/20">
                <div className="flex items-center justify-between border-b border-[#8CA98C]/30 dark:border-[#8CA98C]/20 pb-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#7A2E6F] dark:text-[#8CA98C]">
                      Hadith · Riyad al-Salihin
                    </p>
                    <p className="text-sm font-semibold mt-0.5">
                      Kitab Study Session
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-[#7A2E6F]/12 dark:bg-[#7A2E6F]/35 text-[#7A2E6F] dark:text-[#F3F6F3] border border-[#7A2E6F]/25 font-medium backdrop-blur-sm">
                    <Bookmark className="w-3 h-3" />
                    Page 24
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-[#8CA98C]/35 dark:border-[#8CA98C]/20 bg-white/50 dark:bg-[#0D120E]/55 backdrop-blur-md px-3 py-2 text-xs">
                    <span className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5F825F] dark:text-[#8CA98C]" />
                      Ders 01 — Sincerity of Intention
                    </span>
                    <span className="text-[#465446] dark:text-[#A3B5A3]">
                      Finished
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-[#7A2E6F]/40 dark:border-[#8CA98C]/45 bg-gradient-to-r from-[#7A2E6F]/12 via-[#8CA98C]/15 to-[#7A2E6F]/10 dark:from-[#7A2E6F]/30 dark:to-[#8CA98C]/15 backdrop-blur-md px-3 py-2 text-xs shadow-[0_2px_12px_rgba(122,46,111,0.1)]">
                    <span className="flex items-center gap-2 font-medium">
                      <Headphones className="w-3.5 h-3.5 text-[#7A2E6F] dark:text-[#8CA98C]" />
                      Ders 02 — Patience & Steadfastness
                    </span>
                    <span className="text-[#7A2E6F] dark:text-[#8CA98C] font-semibold">
                      Playing
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#8CA98C]/35 dark:border-[#8CA98C]/20 bg-[#8CA98C]/12 dark:bg-[#0D120E]/55 backdrop-blur-md p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#7A2E6F] dark:text-[#8CA98C]">
                    <FileText className="w-3 h-3" />
                    <span>Saved Note · Ders 02</span>
                  </div>
                  <p className="text-xs text-[#465446] dark:text-[#A3B5A3] leading-relaxed">
                    Three levels of sabr mentioned in the commentary; revisit Hadith #27.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Feature Glass Cards */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#7A2E6F]/12 dark:bg-[#7A2E6F]/30 border border-[#7A2E6F]/25 flex items-center justify-center">
                <Layers className="w-5 h-5 text-[#7A2E6F] dark:text-[#8CA98C]" />
              </div>
              <h2 className="font-semibold text-base">Organized Library</h2>
              <p className="text-xs text-[#465446] dark:text-[#A3B5A3] leading-relaxed">
                Group Kitabs by Islamic science or add your own categories anytime.
              </p>
            </div>

            <div className="glass-card p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#8CA98C]/25 dark:bg-[#8CA98C]/20 border border-[#8CA98C]/40 flex items-center justify-center">
                <Headphones className="w-5 h-5 text-[#7A2E6F] dark:text-[#8CA98C]" />
              </div>
              <h2 className="font-semibold text-base">PDF & Audio Together</h2>
              <p className="text-xs text-[#465446] dark:text-[#A3B5A3] leading-relaxed">
                Pin your last PDF page and mark each audio track Finished or Not Finished.
              </p>
            </div>

            <div className="glass-card p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#7A2E6F]/12 dark:bg-[#7A2E6F]/30 border border-[#7A2E6F]/25 flex items-center justify-center">
                <NotebookPen className="w-5 h-5 text-[#7A2E6F] dark:text-[#8CA98C]" />
              </div>
              <h2 className="font-semibold text-base">Notes per Ders</h2>
              <p className="text-xs text-[#465446] dark:text-[#A3B5A3] leading-relaxed">
                Save notes for every lesson, cleanly tagged by Category and Kitab.
              </p>
            </div>
          </div>
        </section>

        {/* 5 Included Sciences */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-14">
          <h2 className="text-base font-semibold mb-3 text-[#1A241A] dark:text-[#F3F6F3]">
            Default Study Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {CORE_CATEGORIES.map((item) => (
              <div
                key={item.name}
                className="glass-card p-4 space-y-1 hover:border-[#7A2E6F]/45 dark:hover:border-[#8CA98C]/45"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm">{item.name}</span>
                  <span className="font-arabic text-lg text-[#7A2E6F] dark:text-[#8CA98C]">
                    {item.ar}
                  </span>
                </div>
                <p className="text-xs text-[#465446] dark:text-[#A3B5A3]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#8CA98C]/30 dark:border-[#8CA98C]/20 bg-white/40 dark:bg-[#141C16]/40 backdrop-blur-md py-5 px-4 text-center text-xs text-[#465446] dark:text-[#A3B5A3]">
        سَبِيل · Sabil Islamic Ders Learning Platform
      </footer>
    </div>
  );
}
