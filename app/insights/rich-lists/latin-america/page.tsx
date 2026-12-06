import type { Metadata } from "next";
import { richLatam, listsUpdated } from "@/content/lists";
import { RichListView } from "./RichListView";
import "../../lists.css";

export const metadata: Metadata = {
  title: "Rich lists: Latin America",
  description: "The largest fortunes in Brazil, Mexico, Chile, Colombia, Argentina and Peru — who holds them, where the money came from, built or inherited.",
  alternates: { canonical: "/insights/rich-lists/latin-america" },
};

export default function RichListPage() {
  return <RichListView data={richLatam} updated={listsUpdated} />;
}
