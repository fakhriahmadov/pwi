import { redirect } from "next/navigation";
import { currentUser } from "@/lib/accounts";

/** Admin pages: the person must still be an active admin in the database (not only hold an admin cookie). */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const u = await currentUser();
  if (!u || u.role !== "admin") redirect("/signin?next=/admin");
  return children;
}
