"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function LoginForm() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const values = new FormData(event.currentTarget);
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch("/api/auth/sign-in/email", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: values.get("email"), password: values.get("password") }),
      });
      if (!response.ok) throw new Error("Sign-in rejected");
      router.replace("/cont");
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <form method="post" action="/api/auth/sign-in/email" onSubmit={submit} aria-busy={pending}>
      {failed && <p className="error" role="alert">Autentificarea nu a reușit. Verifică datele și încearcă din nou.</p>}
      <div className="field">
        <label htmlFor="email">Adresă de e-mail</label>
        <input id="email" name="email" type="email" autoComplete="username" required maxLength={254} />
      </div>
      <div className="field">
        <label htmlFor="password">Parolă</label>
        <div className="password-row">
          <input id="password" name="password" type={visible ? "text" : "password"} autoComplete="current-password" required maxLength={128} />
          <button className="password-toggle" type="button" aria-controls="password" aria-label={visible ? "Ascunde parola" : "Afișează parola"} onClick={() => setVisible(!visible)}>
            {visible ? "Ascunde" : "Afișează"}
          </button>
        </div>
      </div>
      <button className="primary" type="submit" disabled={pending}>{pending ? "Se verifică…" : "Intră în cont"}</button>
      {pending && <p className="status" role="status">Se verifică datele de autentificare…</p>}
    </form>
  );
}
