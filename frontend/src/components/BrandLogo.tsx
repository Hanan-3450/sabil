import { BookOpen } from "lucide-react";

export function BrandLogo({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${
          size === "sm" ? "w-9 h-9" : "w-10 h-10"
        } rounded-lg bg-[#8CA98C]/20 dark:bg-[#1A241A] border border-[#1A241A]/20 dark:border-[#3A4D3A] flex items-center justify-center shrink-0`}
      >
        <BookOpen className="w-5 h-5 text-[#7A2E6F] dark:text-[#8CA98C]" />
      </div>
      <div className="leading-none">
        <div
          className={`font-arabic font-bold text-[#7A2E6F] dark:text-[#8CA98C] ${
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