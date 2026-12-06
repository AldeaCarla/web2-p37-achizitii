"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Theme = "auto" | "light" | "dark";

export function ThemeSelector({ initialTheme }: { initialTheme: Theme }) {
  const [theme, setTheme] = useState(initialTheme);

  return (
    <label className="theme">
      Temă
      <select value={theme} onChange={(event) => {
        const selected = event.target.value as Theme;
        setTheme(selected);
        document.documentElement.dataset.theme = selected;
        const secure = location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `p37-theme=${selected}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
      }}>
        <option value="auto">Sistem</option>
        <option value="light">Deschisă</option>
        <option value="dark">Întunecată</option>
      </select>
    </label>
  );
}

export function SignInLink() {
  const pathname = usePathname();
  return pathname === "/" ? <Link className="nav-link" href="/login">Autentificare</Link> : null;
}
