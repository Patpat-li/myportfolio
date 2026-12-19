"use client";

export default function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }
  return (
    <button
      onClick={toggle}
      aria-label="Switch light or dark theme"
      className="h-11 w-11 rounded-lg border border-line text-base leading-none text-ink transition-colors hover:border-muted sm:h-9 sm:w-9"
    >
      ◐
    </button>
  );
}
