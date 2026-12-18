import { BookOpen } from "lucide-react";

export function BrandLogo({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${
          size === "sm" ? "w-9 h-9" : "w-10 h-10"
        } rounded-xl bg-gradient-to-br from-[#0F5C4C]/15 via-white/75 to-[#B88A3E]/20 dark:from-[#2BB896]/20 dark:via-[#10231F]/80 dark:to-[#E2B96F]/20 backdrop-blur-md border border-[#0F5C4C]/25 dark:border-[#E2B96F]/30 shadow-[0_4px_14px_rgba(15,92,76,0.12),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center justify-center shrink-0`}
      >
        <BookOpen className="w-5 h-5 text-[#0F5C4C] dark:text-[#2BB896]" />
      </div>
      <div className="leading-none">
        <div
          className={`font-arabic font-bold text-[#8F6826] dark:text-[#E2B96F] ${
            size === "sm" ? "text-xl" : "text-2xl"
          }`}
        >
          سَبِيل
        </div>
        <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#4E635E] dark:text-[#94ACA6] mt-0.5">
          Sabil
        </div>
      </div>
    </div>
  );
}
