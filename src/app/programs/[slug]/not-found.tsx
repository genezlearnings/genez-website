import Link from "next/link";

import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";

export default function CourseNotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-[70vh] flex-1 flex-col items-center justify-center bg-[#F8F7FB] px-4 pb-28 pt-16 text-center">
        <h1 className="text-2xl text-[#0F172A] sm:text-3xl">Program not found</h1>
        <p className="mt-3 max-w-md text-[#0F172A]/65">
          This course may have moved. Browse all live programs and pick the best fit.
        </p>
        <Link
          href="/programs"
          className="mt-8 inline-flex rounded-full bg-[var(--primary)] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
        >
          View all programs
        </Link>
      </main>
      <Footer />
    </>
  );
}
