import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Privacy notice' };

export default function PrivacyPage() {
  return (
    <main className="min-h-dvh bg-canvas px-4 py-6 text-ink sm:px-6 sm:py-12">
      <article className="mx-auto max-w-prose rounded-[22px] border border-oc-ink bg-white p-5 sm:p-10">
        <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-indigo-700">Off Campus</Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">Privacy notice</h1>
        <p className="mt-3 leading-7">When you post or comment, other signed-in members see the username you chose. Details you share can still identify you.</p>

        <div className="mt-8 space-y-6 leading-7 [&_h2]:mb-1 [&_h2]:text-lg [&_h2]:font-semibold">
          <section>
            <h2>Signing in with Google</h2>
            <p>We use your verified Google email address to generate a private account ID so you can return to the same forum account. The forum database does not store your email address, real name, Google account ID or profile photo. Your session includes your own forum ID. Other members see your username on your contributions.</p>
          </section>
          <section>
            <h2>Posts, comments and votes</h2>
            <p>We keep your forum ID, username, posts, comments, votes and activity timestamps to operate the forum. Your posts and comments appear under the same username across boards. Votes are linked to your account so you can change your vote. Members see the post’s score.</p>
          </section>
          <section>
            <h2>Reports and moderation</h2>
            <p>When you report a post or comment, we record the content you flagged, your reason, the time and your forum ID. This lets us count repeat reports from the same account once. Moderators can review the content and reasons, hide content and suspend accounts. The moderation queue does not display the reporter’s ID.</p>
          </section>
          <section>
            <h2>Cookies and service providers</h2>
            <p>Google handles account verification. An encrypted session cookie keeps you signed in for up to seven days. Signing out clears that session from your browser.</p>
            <p className="mt-2">We use Vercel and Render for hosting, Supabase for database storage and Upstash to limit repeated requests. For sign-in rate limits, the forum converts your IP address to a keyed hash before sending it to Upstash. The forum database does not store your IP address. Service providers may keep network logs that include it.</p>
          </section>
          <section>
            <h2>Deleting content and contacting us</h2>
            <p>You can delete your own posts. Deleting a post also removes its comments and votes from the active forum database. Earlier copies may remain in hosting backups. For an account deletion request or a privacy question, contact the forum administrator through the campus channel where Off Campus was announced. Share your forum username privately and leave out passwords or sign-in codes.</p>
          </section>
        </div>

        <Link href="/login" className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">Back to sign-in</Link>
      </article>
    </main>
  );
}
