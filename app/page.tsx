import { Benefits } from "@/components/Benefits";
import { CaseStudies } from "@/components/CaseStudies";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HomeLeaderboard } from "@/components/HomeLeaderboard";
import { Navbar } from "@/components/Navbar";
import { Problem } from "@/components/Problem";
import { Rewards } from "@/components/Rewards";
import { Solution } from "@/components/Solution";
import { Stats } from "@/components/Stats";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <Problem />
        <Solution />
        <Rewards />
        <Stats />
        <HomeLeaderboard />
        <CaseStudies />
        <Benefits />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
