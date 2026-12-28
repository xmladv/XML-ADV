import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function PainelPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  const [total, open, overdue] = await Promise.all([
    prisma.legalCase.count(),
    prisma.legalCase.count({ where: { status: { notIn: ["CONCLUIDO", "ARQUIVADO"] } } }),
    prisma.legalCase.count({ where: { deadline: { lt: new Date() }, status: { notIn: ["CONCLUIDO", "ARQUIVADO"] } } })
  ]);
  return <main><section className="panel">
    <h1>Central Jurídica</h1>
    <p>Olá, {session.user.name}. Perfil: <strong>{(session.user as {role?: string}).role}</strong></p>
    <p>Processos cadastrados: <strong>{total}</strong></p>
    <p>Em andamento: <strong>{open}</strong></p>
    <p>Com prazo vencido: <strong>{overdue}</strong></p>
    {(session.user as {role?: string}).role === "ADMIN" && <p><a href="/admin">Área administrativa</a></p>}
    <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
      <button type="submit">Sair</button>
    </form>
  </section></main>;
}