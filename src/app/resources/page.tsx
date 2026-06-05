import type { Metadata } from "next";

import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { ResourcesContent } from "@/components/resources";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Resources | ${SITE_NAME}`,
  description:
    "Resources Hub is coming soon with free learning guides, templates, mini lessons, and career support materials.",
};

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex-1">
        <ResourcesContent />
      </main>
      <Footer />
    </>
  );
}
