"use client";

import { useState, useEffect } from "react";
import SplashScreen from "@/components/splash-screen";
import BrowserUI from "@/components/browser-ui";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [opacity, setOpacity] = useState(90);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // Splash screen duration

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);
  
  return (
    <div className="h-svh w-full bg-background transition-colors duration-300">
      {loading ? (
        <SplashScreen />
      ) : (
        <div className="h-full w-full p-0 sm:p-4 md:p-8 flex items-center justify-center animate-in fade-in duration-500">
            <BrowserUI
              theme={theme}
              setTheme={setTheme}
              opacity={opacity}
              setOpacity={setOpacity}
            />
        </div>
      )}
    </div>
  );
}
