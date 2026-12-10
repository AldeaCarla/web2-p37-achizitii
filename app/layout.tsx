import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";
import { SignInLink, ThemeSelector } from "./theme";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Achiziții publice în județul Sibiu | P37", template: "%s | P37" },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const preference = (await cookies()).get("p37-theme")?.value;
  const theme = preference === "light" || preference === "dark" ? preference : "auto";

  return (
    <html lang="ro" data-theme={theme}>
      <body>
        <a className="skip" href="#continut">Treci la conținut</a>
        <header>
          <nav className="shell" aria-label="Navigare principală">
            <Link className="brand" href="/">
              <span className="mark" aria-hidden="true" />P37 · Achiziții publice
            </Link>
            <div className="nav-actions">
              <ThemeSelector initialTheme={theme} />
              <SignInLink />
            </div>
          </nav>
        </header>
        {children}
        <footer><div className="shell">P37 · Tehnologii Web II</div></footer>
      </body>
    </html>
  );
}
