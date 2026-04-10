import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogosStrip from "@/components/LogosStrip";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import DoctorsSection from "@/components/DoctorsSection";
import BookingSection from "@/components/BookingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <LogosStrip />
    <ServicesSection />
    <WhyChooseUs />
    <DoctorsSection />
    <BookingSection />
    <TestimonialsSection />
    <BlogSection />
    <Footer />
    <ChatBot />
  </div>
);

export default Index;
