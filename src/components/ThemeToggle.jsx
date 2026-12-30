import { useTheme } from "../hooks/useTheme";
import { MoonIcon, SunIcon } from "./Icons";

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 border border-line bg-card px-2.5 text-ink transition-colors hover:border-accent sm:px-3"
    >
      {isDark ? (
        <>
          <SunIcon className="h-[17px] w-[17px] shrink-0" />
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] sm:inline">
            Light
          </span>
        </>
      ) : (
        <>
          <MoonIcon className="h-[17px] w-[17px] shrink-0" />
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] sm:inline">
            Dark
          </span>
        </>
      )}
    </button>
  );
}
