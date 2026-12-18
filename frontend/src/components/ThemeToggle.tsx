import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="glass-panel inline-flex items-center gap-2 px-3 py-2 rounded-xl text-[#4E635E] dark:text-[#94ACA6] hover:text-[#0F5C4C] dark:hover:text-[#E2B96F] hover:border-[#0F5C4C]/35 dark:hover:border-[#E2B96F]/40 transition-all cursor-pointer text-sm"
      aria-label="Toggle light or dark mode"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-[#E2B96F]" />
      ) : (
        <Moon className="w-4 h-4 text-[#0F5C4C]" />
      )}
      {showLabel && <span>{isDark ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}
