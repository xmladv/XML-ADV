import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if ((session.user as {role?: string}).role !== "ADMIN") redirect("/painel");
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" }, select: { id: true, name: true, email: true, role: true, active: true, createdAt: true } });
  return <main><section className="panel"><h1>Painel do administrador</h1>
    <p>Usuários cadastrados: {users.length}</p>
    <ul>{users.map(u => <li key={u.id}>{u.name} — {u.email} — {u.role} — {u.active ? "Ativo" : "Inativo"}</li>)}</ul>
    <a href="/painel">Voltar ao painel</a>
  </section></main>;
}