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
      <main className="relative flex flex-1 flex-col overflow-x-hidden bg-white">
        <Hero />
        <div className="home-page-body relative z-[2] bg-white">
        <ProgramsPreview />
        <HowItWorks />
        <PlacementSupport />
        <Accreditations />
        <WhyGeneZ />
        <LogoMarquee />
        <Testimonials />
        </div>
      </main>
      <Footer />
    </>
  );
}
