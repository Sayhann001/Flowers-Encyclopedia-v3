import Link from "next/link";
import { ArrowLeft, Flower2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFC9CC] bg-[#FFFDF9] text-[#C07A84] shadow-xs">
        <Flower2 className="h-7 w-7" />
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.26em] text-[#8A9B83]">
        Uncharted Garden Path
      </p>
      <h1 className="font-serif-display mt-2 text-4xl font-semibold text-[#1F3026] sm:text-5xl">
        This blossom could not be found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[#4C5B4E]">
        Perhaps it is sleeping underground waiting for spring, or the path shifted slightly. Let us return to our fifty curated flowers.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#1F3026] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#2E4537]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC2] bg-[#FFFDF9] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F3026] hover:border-[#C07A84]"
        >
          <span>Explore All 50 Flowers</span>
        </Link>
      </div>
    </div>
  );
}
