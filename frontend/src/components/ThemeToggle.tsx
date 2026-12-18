import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 px-2.5 py-2 rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] bg-white dark:bg-[#161D17] text-[#57534E] dark:text-[#9CA89C] hover:text-[#0B0F0D] dark:hover:text-[#ECEAE4] hover:bg-[#FAF8F5] dark:hover:bg-[#0B0F0D] transition-colors cursor-pointer text-sm"
      aria-label="Toggle light or dark mode"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      {showLabel && <span>{isDark ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}