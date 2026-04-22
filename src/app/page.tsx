import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import {
  Features,
  ClassesSection,
  AssignmentsSection,
  DashboardPreview,
  HowItWorks,
  Footer,
} from "@/components/landing/Sections";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <ClassesSection />
      <AssignmentsSection />
      <DashboardPreview />
      <HowItWorks />
      <Footer />
    </main>
  );
}
