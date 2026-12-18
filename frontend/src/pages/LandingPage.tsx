import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  FileText,
  Headphones,
  Layers,
  NotebookPen,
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
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="border-b border-[#E7E5E4] dark:border-[#2A362A] bg-white/90 dark:bg-[#161D17]/90 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link to="/">
            <BrandLogo size="sm" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            {user ? (
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-lg bg-[#1A241A] hover:bg-[#0B0F0D] dark:bg-[#2B3A2B] dark:hover:bg-[#364936] text-white text-xs sm:text-sm font-medium transition-colors"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#57534E] dark:text-[#9CA89C] hover:text-[#0B0F0D] dark:hover:text-[#ECEAE4]"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="px-3.5 sm:px-4 py-2 rounded-lg bg-[#1A241A] hover:bg-[#0B0F0D] dark:bg-[#2B3A2B] dark:hover:bg-[#364936] text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero: Clean 2-Column Layout */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-18 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-[#1A241A]/8 dark:bg-[#1A241A] text-[#1A241A] dark:text-[#9DB89D] border border-[#1A241A]/15 dark:border-[#3A4D3A]">
                Islamic Ders Study Workspace
              </span>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug">
                Your Kitab, audio lessons, and notes in one quiet space.
              </h1>

              <p className="text-base text-[#57534E] dark:text-[#9CA89C] leading-relaxed max-w-xl">
                Upload your study PDFs and audio lectures, pin your last page, and keep clear notes for every ders.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to={user ? "/dashboard" : "/register"}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1A241A] hover:bg-[#0B0F0D] dark:bg-[#2B3A2B] dark:hover:bg-[#364936] text-white text-sm font-medium transition-colors"
                >
                  <span>{user ? "Open Dashboard" : "Start Studying"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {!user && (
                  <Link
                    to="/login"
                    className="px-5 py-2.5 rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-[#FAF8F5] dark:hover:bg-[#0B0F0D] text-sm font-medium transition-colors"
                  >
                    Sign in
                  </Link>
                )}
              </div>
            </div>

            {/* Realistic Study Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E7E5E4] dark:border-[#2A362A] pb-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#1A241A] dark:text-[#9DB89D]">
                      Hadith · Riyad al-Salihin
                    </p>
                    <p className="text-sm font-semibold mt-0.5">
                      Kitab Study Session
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-md bg-[#1A241A]/8 dark:bg-[#1A241A] text-[#1A241A] dark:text-[#9DB89D] font-medium">
                    <Bookmark className="w-3 h-3" />
                    Page 24
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] bg-[#FAF8F5] dark:bg-[#0B0F0D] px-3 py-2 text-xs">
                    <span className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1A241A] dark:text-[#9DB89D]" />
                      Ders 01 — Sincerity of Intention
                    </span>
                    <span className="text-[#57534E] dark:text-[#9CA89C]">
                      Finished
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-[#1A241A]/40 dark:border-[#4A634A] bg-[#1A241A]/5 dark:bg-[#1A241A]/80 px-3 py-2 text-xs">
                    <span className="flex items-center gap-2 font-medium">
                      <Headphones className="w-3.5 h-3.5 text-[#1A241A] dark:text-[#9DB89D]" />
                      Ders 02 — Patience & Steadfastness
                    </span>
                    <span className="text-[#1A241A] dark:text-[#9DB89D] font-medium">
                      Playing
                    </span>
                  </div>
                </div>

                <div className="rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] bg-[#FAF8F5] dark:bg-[#0B0F0D] p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#1A241A] dark:text-[#9DB89D]">
                    <FileText className="w-3 h-3" />
                    <span>Saved Note · Ders 02</span>
                  </div>
                  <p className="text-xs text-[#57534E] dark:text-[#9CA89C] leading-relaxed">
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
            <div className="rounded-xl border border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] p-5 space-y-2">
              <Layers className="w-5 h-5 text-[#1A241A] dark:text-[#9DB89D]" />
              <h2 className="font-semibold text-base">Organized Library</h2>
              <p className="text-xs text-[#57534E] dark:text-[#9CA89C] leading-relaxed">
                Group Kitabs by Islamic science or add your own categories anytime.
              </p>
            </div>

            <div className="rounded-xl border border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] p-5 space-y-2">
              <Headphones className="w-5 h-5 text-[#1A241A] dark:text-[#9DB89D]" />
              <h2 className="font-semibold text-base">PDF & Audio Together</h2>
              <p className="text-xs text-[#57534E] dark:text-[#9CA89C] leading-relaxed">
                Pin your last PDF page and mark each audio track Finished or Not Finished.
              </p>
            </div>

            <div className="rounded-xl border border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] p-5 space-y-2">
              <NotebookPen className="w-5 h-5 text-[#1A241A] dark:text-[#9DB89D]" />
              <h2 className="font-semibold text-base">Notes per Ders</h2>
              <p className="text-xs text-[#57534E] dark:text-[#9CA89C] leading-relaxed">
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
                className="rounded-xl border border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] p-4 space-y-1"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm">{item.name}</span>
                  <span className="font-arabic text-lg text-[#1A241A] dark:text-[#9DB89D]">
                    {item.ar}
                  </span>
                </div>
                <p className="text-xs text-[#57534E] dark:text-[#9CA89C]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E7E5E4] dark:border-[#2A362A] py-5 px-4 text-center text-xs text-[#57534E] dark:text-[#9CA89C]">
        سَبِيل · Sabil Islamic Ders Learning Platform
      </footer>
    </div>
  );
}