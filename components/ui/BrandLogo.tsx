import Link from "next/link";

export default function BrandLogo({ href = "/login" }: { href?: string }) {
  return <Link href={href} aria-label="off campus home" className="inline-flex min-h-12 items-center gap-2.5 rounded-[14px] focus-visible:outline-oc-lavender-deep">
    <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-oc-ink">
      <svg width="34" height="31" viewBox="0 0 124 112" role="img" aria-label="off campus logo">
        <circle cx="50" cy="50" r="38" fill="#CDBEFF" stroke="#F5F2EC" strokeWidth="4" />
        <path d="M64 86 L60 106 L86 88 Z" fill="#D4FF4F" stroke="#F5F2EC" strokeWidth="4" strokeLinejoin="round" />
        <rect x="56" y="48" width="58" height="42" rx="16" fill="#D4FF4F" stroke="#F5F2EC" strokeWidth="4" />
        <rect x="66" y="84" width="17" height="8" fill="#D4FF4F" />
        <circle cx="74" cy="69" r="3.6" fill="#15131C" />
        <circle cx="85" cy="69" r="3.6" fill="#15131C" />
        <circle cx="96" cy="69" r="3.6" fill="#15131C" />
      </svg>
    </span>
    <span className="hidden whitespace-nowrap min-[360px]:inline font-oc-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em]">off campus<span className="text-oc-lavender-deep">.</span></span>
  </Link>;
}
