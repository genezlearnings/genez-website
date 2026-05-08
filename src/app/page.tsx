import {
  Accreditations,
  Footer,
  Header,
  Hero,
  HowItWorks,
  LogoMarquee,
  PlacementSupport,
  ProgramsPreview,
  Testimonials,
  WhyGeneZ,
} from "@/components/home";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 overflow-x-hidden bg-white">
        <Hero />
        <ProgramsPreview />
        <HowItWorks />
        <PlacementSupport />
        <Accreditations />
        <WhyGeneZ />
        <LogoMarquee />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
