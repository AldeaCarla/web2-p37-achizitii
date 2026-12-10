import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "../../lib/auth";
import { SignOut } from "./sign-out";

export default async function Account() {
  const session = await auth().api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  return (
    <main className="shell login-main" id="continut">
      <section className="panel" aria-labelledby="titlu">
        <h1 id="titlu">Contul meu</h1>
        <p className="login-intro">{session.user.email}</p>
        <SignOut />
      </section>
    </main>
  );
}
