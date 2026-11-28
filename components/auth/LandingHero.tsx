import Link from "next/link";
import { Icon, boardIcons } from "@/components/ui/Icon";
import { BOARDS, type BoardSlug } from "@/lib/boards";

const chipStyles: Record<BoardSlug, string> = {
  general: "bg-oc-lavender -rotate-2",
  cse: "bg-white rotate-[1.5deg]",
  hostel: "bg-oc-lime -rotate-1",
  placements: "bg-white rotate-2",
  confessions: "bg-oc-ink text-white -rotate-[1.5deg]",
};

export default function LandingHero() {
  return <section aria-label="About off campus" className="flex min-w-0 flex-[1_1_100%] flex-col gap-7 min-[900px]:flex-[1_1_480px]">
    <p className="self-start rounded-full bg-oc-ink px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-oc-lime">campus lore, unfiltered</p>
    <h1 className="font-oc-display text-[length:min(40px,8.7vw)] font-bold leading-[0.95] tracking-[-0.045em] text-oc-headline min-[900px]:text-[length:clamp(40px,5vw,95px)] min-[1092px]:max-[1279px]:text-[length:calc(5.5vw-12px)]">
      <span className="block">big thoughts.</span>{" "}
      <span className="block">real conversations.</span>{" "}
      <span className="mt-2 inline-block -rotate-[1.5deg] rounded-2xl bg-oc-lime px-3.5">your chosen name.</span>
    </h1>
    <p className="max-w-[480px] text-lg leading-[1.6] text-oc-muted">From the question you almost didn’t ask to the advice that makes a difference. There’s a place for it here.</p>
    <ul aria-label="Boards" className="flex max-w-[560px] flex-wrap gap-2.5">
      {BOARDS.map(board => <li key={board.slug}>
        <Link href={`/board/${board.slug}`} prefetch={false} className={`inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-oc-ink px-[18px] py-2.5 text-[15px] font-semibold focus-visible:outline-oc-lavender-deep motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:hover:rotate-0 ${chipStyles[board.slug]}`}>
          <Icon name={boardIcons[board.slug] || "chat"} strokeWidth={2} className="h-4 w-4" />{board.label}
        </Link>
      </li>)}
    </ul>
  </section>;
}
