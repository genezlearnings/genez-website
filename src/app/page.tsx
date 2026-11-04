import {
  Accreditations,
  Footer,
  Header,
  Hero,
  GenezDifference,
  LogoMarquee,
  PlacementSupport,
  ProgramsPreview,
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
        <Accreditations />
        <GenezDifference />
        <WhyGeneZ />
        <LogoMarquee />
        <PlacementSupport />
        </div>
      </main>
      <Footer />
    </>
  );
}
