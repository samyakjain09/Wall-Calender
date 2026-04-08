import { useEffect, useMemo, useState } from "react";
import Calendar from "./components/Calendar";

const THEME_KEY = "wall-calendar-theme";

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme) {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const heroImage = useMemo(
    () =>
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
    [],
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.45),_transparent_35%),linear-gradient(180deg,var(--app-bg),var(--app-bg-accent))] text-[var(--text-primary)] transition-colors duration-500">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <section className="relative flex-1">
          <div className="absolute inset-x-0 top-0 -z-10 mx-auto h-72 max-w-4xl rounded-full bg-[radial-gradient(circle,_var(--glow),_transparent_70%)] blur-3xl" />
          <Calendar
            heroImage={heroImage}
            theme={theme}
            onThemeToggle={() =>
              setTheme((currentTheme) =>
                currentTheme === "light" ? "dark" : "light",
              )
            }
          />
        </section>
      </div>
    </main>
  );
}

export default App;
