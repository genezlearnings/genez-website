import type { Metadata } from "next";

import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { InternshipsContent } from "@/components/internships";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `CDM Internship | ${SITE_NAME}`,
  description:
    "Beginner-friendly Clinical Data Management internship — 15 or 30 days, hands-on tasks, certificate and LOR eligibility, mentor support with Tamil + English.",
};

export default function InternshipsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex-1">
        <InternshipsContent />
      </main>
      <Footer />
    </>
  );
}
