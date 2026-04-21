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
import { AuthSection } from "@/components/landing/AuthSection";
import { UserProvider } from "@/context/UserContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";

export default function LandingPage() {
  return (
    <UserProvider>
      <LanguageProvider>
        <ThemeProvider>
          <main className="min-h-screen bg-background">
            <Navbar />
            <Hero />
            <Features />
            <ClassesSection />
            <AssignmentsSection />
            <DashboardPreview />
            <HowItWorks />
            <AuthSection />
            <Footer />
          </main>
        </ThemeProvider>
      </LanguageProvider>
    </UserProvider>
  );
}
