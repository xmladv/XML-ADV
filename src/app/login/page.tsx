import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export default function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  async function login(formData: FormData) {
    "use server";
    try {
      await signIn("credentials", {
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        redirectTo: "/painel"
      });
    } catch (error) {
      if (error instanceof AuthError) {
        throw new Error("E-mail ou senha inválidos, ou usuário desativado.");
      }
      throw error;
    }
  }
  return <main><section className="panel">
    <h1>Central de Monitoramento Jurídico</h1>
    <p className="muted">Acesso restrito a colaboradores autorizados.</p>
    <form action={login}>
      <label htmlFor="email">E-mail institucional</label>
      <input id="email" name="email" type="email" autoComplete="username" required />
      <label htmlFor="password">Senha</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required />
      <button type="submit">Entrar</button>
    </form>
    <p className="muted">Se não tiver acesso, solicite ao administrador do escritório.</p>
  </section></main>;
}