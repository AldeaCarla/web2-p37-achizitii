"use client";

import { useState } from "react";

export function SignOut() {
  const [failed, setFailed] = useState(false);

  async function signOut() {
    try {
      const response = await fetch("/api/auth/sign-out", { method: "POST" });
      if (!response.ok) throw new Error("Sign-out rejected");
      window.location.replace("/login");
    } catch {
      setFailed(true);
    }
  }

  return (
    <>
      {failed && <p className="error" role="alert">Deconectarea nu a reușit. Încearcă din nou.</p>}
      <button className="primary" type="button" onClick={signOut}>Deconectare</button>
    </>
  );
}
