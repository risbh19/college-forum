import Link from "next/link";
import { BOARDS } from "@/lib/boards";

export default function BoardBadge({ slug }: { slug: string }) {
  const board = BOARDS.find((item) => item.slug === slug);
  const colors: Record<string, string> = {
    general: "bg-oc-lavender text-ink", cse: "bg-white text-ink", hostel: "bg-oc-lime text-ink",
    placements: "bg-oc-paper text-ink", confessions: "bg-ink text-white",
  };
  return <Link href={`/board/${slug}`} className={`inline-flex min-h-11 items-center rounded-full border border-ink hover:underline px-3 py-2 text-sm font-semibold transition-colors ${colors[slug] || "bg-slate-100 text-muted"}`}>{board?.label || slug}</Link>;
}
