import Link from "next/link"
import { SITE_NAME } from "@/lib/site"

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white">
      <p className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase">{SITE_NAME}</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight font-display">This page could not be found.</h1>
      <p className="mt-4 max-w-md text-gray-400">
        The link may be mistyped, or this preview is no longer available.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
      >
        Back to Home
      </Link>
    </main>
  )
}
