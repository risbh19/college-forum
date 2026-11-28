"use client";
import BrandLogo from "@/components/ui/BrandLogo";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { Icon } from "@/components/ui/Icon";

export default function Navbar({ isAdmin = false }: { isAdmin?: boolean }) {
  const username = useSession().data?.user.username;
  return <header className="sm:sticky sm:top-0 z-30 border-b border-line bg-oc-paper/95 backdrop-blur-md">
    <div className="flex min-h-[76px] w-full flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-10">
      <BrandLogo href="/" />
      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-4">
        {isAdmin && <Link href="/admin" aria-label="Moderation" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-medium text-indigo-700"><Icon name="shield" className="h-5 w-5 sm:hidden" /><span className="hidden sm:inline">Moderation</span></Link>}
        <Link href="/create" aria-label="Start a discussion" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-ink bg-oc-lime px-3 text-sm font-semibold text-ink transition-colors hover:bg-oc-lavender sm:px-4"><Icon name="plus" className="h-4 w-4" /><span className="hidden sm:inline">Start a discussion</span><span className="hidden min-[400px]:inline sm:hidden">New post</span></Link>
        <div className="hidden min-w-0 items-center gap-2.5 border-l border-line pl-4 md:flex"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold uppercase text-indigo-700" aria-hidden="true">{username?.slice(0, 2) || "u"}</span><div className="min-w-0"><p className="max-w-36 truncate text-sm font-semibold text-ink" title={username ? `u/${username}` : undefined}>u/{username || "…"}</p><p className="text-xs text-muted">Your chosen identity</p></div></div>
        <button type="button" onClick={() => signOut({ callbackUrl: "/login" })} aria-label="Log out" title="Log out" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-slate-100 hover:text-ink"><Icon name="logout" className="h-5 w-5" /></button>
      </div>
    </div>
  </header>;
}
