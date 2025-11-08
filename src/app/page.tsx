import Header from '@/components/common/header';
import HeroSection from '@/components/sections/hero';
import PortfolioSection from '@/components/sections/portfolio';
import ResumeSection from '@/components/sections/resume';
import BlogSection from '@/components/sections/blog';
import ContactSection from '@/components/sections/contact';
import Footer from '@/components/common/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PortfolioSection />
        <ResumeSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
