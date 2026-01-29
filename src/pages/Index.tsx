import { Suspense, lazy } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import PageTransition from "@/components/PageTransition";

const ContactFormSection = lazy(() => import("@/components/home/ContactFormSection"));
const AboutPreview = lazy(() => import("@/components/home/AboutPreview"));
const ServicesSection = lazy(() => import("@/components/home/ServicesSection"));
const CreditSection = lazy(() => import("@/components/home/CreditSection"));
const GoogleReviews = lazy(() => import("@/components/home/GoogleReviews"));
const GoogleMap = lazy(() => import("@/components/home/GoogleMap"));

const Index = () => {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <Suspense fallback={null}>
            <div className="content-defer">
              <ContactFormSection />
            </div>
            <div className="content-defer">
              <AboutPreview />
            </div>
            <div className="content-defer">
              <ServicesSection />
            </div>
            <div className="content-defer">
              <CreditSection />
            </div>
            <div className="content-defer">
              <GoogleReviews />
            </div>
            <div className="content-defer">
              <GoogleMap />
            </div>
          </Suspense>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Index;
