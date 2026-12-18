import { BookOpen } from "lucide-react";

export function BrandLogo({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${
          size === "sm" ? "w-9 h-9" : "w-10 h-10"
        } rounded-lg bg-[#1F2A1F]/8 dark:bg-[#1F2A1F] border border-[#1F2A1F]/20 dark:border-[#3A4D3A] flex items-center justify-center shrink-0`}
      >
        <BookOpen className="w-5 h-5 text-[#1F2A1F] dark:text-[#9DB89D]" />
      </div>
      <div className="leading-none">
        <div
          className={`font-arabic font-bold text-[#1F2A1F] dark:text-[#9DB89D] ${
            size === "sm" ? "text-xl" : "text-2xl"
          }`}
        >
          سَبِيل
        </div>
        <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#57534E] dark:text-[#9CA89C] mt-0.5">
          Sabil
        </div>
      </div>
    </div>
  );
}