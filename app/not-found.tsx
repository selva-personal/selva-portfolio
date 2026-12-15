import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { profile } from "@/data/resume";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-[radial-gradient(60rem_36rem_at_0%_100%,#4a12c8,transparent),radial-gradient(50rem_30rem_at_100%_0%,#151a8c,transparent)] p-6">
      <div className="panel max-w-xl p-8 sm:p-12">
        <LogoMark size={48} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight">
          This page doesn&rsquo;t exist
        </h1>
        <p className="mt-3 text-lg text-soft">
          The address may be mistyped, or it belonged to an earlier version of
          the site.
        </p>
        <Link href="/" className="button-solid mt-8">
          Go to {profile.name}&rsquo;s portfolio
        </Link>
      </div>
    </main>
  );
}
