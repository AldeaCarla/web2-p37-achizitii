import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Autentificare" };

export default function Login() {
  return (
    <main className="shell login-main" id="continut">
      <div className="login-stack">
        <Link className="back" href="/">← Înapoi la pagina principală</Link>
        <section className="panel" aria-labelledby="titlu">
          <h1 id="titlu">Autentificare</h1>
          <p className="login-intro">Introdu adresa de e-mail și parola contului tău.</p>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
