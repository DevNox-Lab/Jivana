import Header from './components/Header';
import Hero from './components/Hero';
import SocialAdsConversionSection from './components/SocialAdsConversionSection';
import TrustReputationSection from './components/TrustReputationSection';
import SeaViewExperienceSection from './components/SeaViewExperienceSection';
import ReservationSection from './components/ReservationSection';
import MenuSection from './components/MenuSection';
import LiveMusicEveningSection from './components/LiveMusicEveningSection';
import OffersAdLandingSection from './components/OffersAdLandingSection';
import FamilyTouristGroupSection from './components/FamilyTouristGroupSection';
import ReviewsSection from './components/ReviewsSection';
import AccessibilityConvenienceSection from './components/AccessibilityConvenienceSection';
import LocationSection from './components/LocationSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-sand-50 text-charcoal-800">
      <Header />
      <main>
        <Hero />
        <SocialAdsConversionSection />
        <TrustReputationSection />
        <SeaViewExperienceSection />
        <ReservationSection />
        <MenuSection />
        <LiveMusicEveningSection />
        <OffersAdLandingSection />
        <FamilyTouristGroupSection />
        <ReviewsSection />
        <AccessibilityConvenienceSection />
        <LocationSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
