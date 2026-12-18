import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 px-2.5 py-2 rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] text-[#57534E] dark:text-[#9CA89C] hover:text-[#0B0F0D] dark:hover:text-[#ECEAE4] hover:bg-[#FAF8F5] dark:hover:bg-[#0B0F0D] transition-colors cursor-pointer text-sm"
      aria-label="Toggle light or dark mode"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      {showLabel && <span>{isDark ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}