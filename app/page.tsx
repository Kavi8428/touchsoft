import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ServicesSection } from "@/components/portfolio/ServicesSection";
import { PortfolioSection } from "@/components/portfolio/PortfolioSection";
import { TestimonialsSection } from "@/components/portfolio/TestimonialsSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { Footer } from "@/components/portfolio/Footer";
import { prisma } from "@/lib/prisma";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const [
    heroContent,
    aboutContent,
    services,
    projects,
    testimonials,
    contactInfo
  ] = await Promise.all([
    prisma.heroContent.findFirst(),
    prisma.aboutContent.findFirst(),
    prisma.service.findMany({ where: { isPublished: true }, orderBy: { order: 'asc' } }),
    prisma.project.findMany({ where: { isPublished: true }, orderBy: { order: 'asc' } }),
    prisma.testimonial.findMany({ orderBy: { order: 'asc' } }),
    prisma.contactInfo.findFirst()
  ]);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <HeroSection data={heroContent} />
        <AboutSection data={aboutContent} />
        <ServicesSection data={services} />
        <PortfolioSection data={projects} />
        <TestimonialsSection data={testimonials} />
        <ContactSection data={contactInfo} />
      </main>
      <Footer />
    </div>
  );
}
