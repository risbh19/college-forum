import type { Metadata } from "next";

import Link from "next/link";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import LandingHero from "@/components/auth/LandingHero";
import BrandLogo from "@/components/ui/BrandLogo";
import LocalLogin from "@/components/auth/LocalLogin";
import { Icon } from "@/components/ui/Icon";
import { isLocalDemo } from "@/lib/local-mode";

// Fonts are bundled (OFL) so builds need no network and the CSP (font-src 'self') holds.
export const metadata: Metadata = { title: { absolute: "off campus" } };

const authErrors: Record<string, string> = {
  AccessDenied: "Please use a verified Gmail or Google Workspace account. A college email address is not required.",
  OAuthSignin: "We couldn't start Google sign-in. Please try again in a moment.",
  OAuthCallback: "Google sign-in couldn't be completed. Please try again.",
  OAuthAccountNotLinked: "Please sign in with the Google account you used previously.",
  Configuration: "Sign-in is temporarily unavailable. Please contact the site administrator.",
  Default: "We couldn't sign you in. Please try again.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string | string[] }> }) {
  const query = await searchParams;
  const localDemo = isLocalDemo();
  const configured = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.NEXTAUTH_SECRET && (process.env.ANON_PEPPER?.length || 0) >= 32 && process.env.BACKEND_URL && (process.env.BACKEND_SHARED_SECRET?.length || 0) >= 32);
  const errorCode = typeof query.error === "string" ? query.error : undefined;

  return (
    <div className={`relative isolate flex min-h-dvh flex-col gap-10 overflow-hidden bg-oc-paper p-5 font-oc-sans text-oc-ink min-[900px]:min-h-[max(900px,100dvh)] min-[900px]:px-12 min-[900px]:pb-8 min-[900px]:pt-7`}>
      <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-oc-lavender min-[900px]:-right-[120px] min-[900px]:-top-[140px] min-[900px]:h-[420px] min-[900px]:w-[420px]" />
      <div aria-hidden="true" className="absolute bottom-[90px] left-[44%] -z-10 hidden h-[120px] w-[120px] rounded-full bg-oc-lime min-[900px]:block" />

      <header className="flex items-center justify-between gap-3">
        <BrandLogo />
        <Link href="/privacy" className="inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-oc-ink bg-white px-4 py-2 text-sm font-medium focus-visible:outline-oc-lavender-deep"><Icon name="shield-outline" strokeWidth={2} className="h-4 w-4" />Privacy</Link>
      </header>

      <main className="flex flex-1 flex-wrap content-center items-center gap-10 min-[900px]:gap-x-14">
        <LandingHero />
        <section aria-label="Join off campus" className="mx-auto flex w-full min-w-0 max-w-[560px] flex-col gap-5 min-[900px]:flex-[1_1_460px]">
          {/* Decorative sample content, not a real post. */}
          <div aria-hidden="true" className="max-w-[320px] rotate-2 self-end rounded-[20px_20px_20px_4px] border-[1.5px] border-oc-ink bg-white px-[18px] py-3.5">
            <p className="text-sm font-semibold text-oc-lavender-deep">nightowl.exe <span className="font-normal text-oc-muted">· just now</span></p>
            <p lang="hi-Latn" className="mt-1 text-base leading-[1.45]">kya placements ke liye DSA enough hai ya projects bhi chahiye?</p>
          </div>

          <div className="flex flex-col gap-5 rounded-[28px] border-[1.5px] border-oc-ink bg-white p-6 shadow-[6px_6px_0_#15131C] sm:rounded-[36px] sm:p-11 sm:shadow-[10px_10px_0_#15131C]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-oc-lavender-deep">{localDemo ? "Explore on your computer" : "a space to be yourself"}</p>
            <h2 className="font-oc-display text-[34px] font-extrabold leading-none tracking-[-0.035em] sm:text-5xl">{localDemo ? "make yourself at home." : "welcome to your common room."}</h2>
            <p className="text-lg leading-[1.55] text-oc-muted">{localDemo ? "Try the forum with a shared demo account. No external sign-in needed." : "Questions, ideas and honest conversations. Bring your perspective."}</p>
            {errorCode && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800">{localDemo ? "We couldn't open this local account. Please try again." : authErrors[errorCode] || authErrors.Default}</p>}
            {localDemo ? <>
              <LocalLogin />
              <p className="border-t-[1.5px] border-dashed border-oc-divider pt-3.5 text-sm leading-6 text-oc-muted">Demo accounts are shared, not private. Avoid sharing personal information.</p>
            </> : <>
              <GoogleSignInButton configured={configured} />
              <div className="flex gap-3 border-t-[1.5px] border-dashed border-oc-divider pt-[18px]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-oc-lavender"><Icon name="shield" strokeWidth={2} className="h-5 w-5" /></span>
                <div>
                  <p className="text-[17px] font-semibold">Your voice. Your alias.</p>
                  <p className="mt-1 text-base leading-[1.55] text-oc-muted">Your posts show your chosen username. Your Google email, name and photo are never stored in the forum database.</p>
                </div>
              </div>
              <details className="group border-t-[1.5px] border-dashed border-oc-divider pt-3.5">
                <summary className="flex min-h-11 list-none items-center gap-2.5 rounded-lg text-base font-semibold focus-visible:outline-oc-lavender-deep [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-oc-lime motion-safe:transition-transform group-open:rotate-45"><Icon name="plus" strokeWidth={2} className="h-3.5 w-3.5" /></span>
                  What anonymity means here
                </summary>
                <p className="pt-2 text-base leading-[1.55] text-oc-muted">Other students only ever see your chosen username. Google is used just to sign you in.</p>
              </details>
            </>}
          </div>
        </section>
      </main>
    </div>
  );
}
