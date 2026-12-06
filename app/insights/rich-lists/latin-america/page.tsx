import type { Metadata } from "next";
import { getLatam } from "@/lib/founder-data";
import { RichListView } from "./RichListView";
import "../../lists.css";

export const metadata: Metadata = {
  title: "Rich lists: Latin America",
  description: "The largest fortunes in Brazil, Mexico, Chile, Colombia, Argentina and Peru — who holds them, where the money came from, built or inherited.",
  alternates: { canonical: "/insights/rich-lists/latin-america" },
};

export const revalidate = 300;

export default async function RichListPage() {
  const { lists, updated } = await getLatam();
  return <RichListView data={lists} updated={updated} />;
}
