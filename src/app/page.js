import HomeClientWrapper from "@/components/layout/HomeClientWrapper";
import Footer from "@/components/navbars/FooterNew";
import HeroSection from "@/components/sections/HeroSection";
import TargetAudienceSection from "@/components/sections/TargetAudienceSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import ChallengesSection from "@/components/sections/ChallengesSection";
import CompaniesSection from "@/components/sections/CompaniesSection";
import BonusSection from "@/components/sections/BonusSection";
import MentorsSection from "@/components/sections/MentorsSection";
import InvestorsSection from "@/components/sections/InvestorsSection";
import VideoTestimonialsSection from "@/components/sections/VideoTestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import BottomFixedCTA from "@/components/interactive/BottomFixedCTA";
import CTAAnimationHandler from "@/components/interactive/CTAAnimationHandler";

export const metadata = {
  title: "Speak English Confidently - Live 1-on-1 Sessions | Clapingo",
  description:
    "Transform your English speaking skills with Clapingo's expert tutors. Join 1M+ learners. Personalized 1-on-1 live sessions. Book your ₹49 trial today!",
  keywords: [
    "English speaking course",
    "learn English online",
    "1-on-1 English tutoring",
    "improve English fluency",
    "English conversation practice",
    "Clapingo",
  ],
  authors: [{ name: "Clapingo" }],
  creator: "Clapingo",
  publisher: "Clapingo",
  openGraph: {
    title: "Speak English Confidently - Live 1-on-1 Sessions | Clapingo",
    description:
      "Transform your English speaking skills with Clapingo's expert tutors. Join 1M+ learners. Book your ₹49 trial today!",
    url: "https://clapingo.com",
    siteName: "Clapingo",
    images: [
      {
        url: "https://r2cdn.clapingo.com/heroImg.webp",
        width: 1200,
        height: 630,
        alt: "Clapingo - English Speaking Platform",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Speak English Confidently - Clapingo",
    description: "Transform your English speaking skills. Book your ₹49 trial!",
    images: ["https://r2cdn.clapingo.com/heroImg.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Home() {
  return (
    <HomeClientWrapper>
      <div style={{ paddingBottom: "100px" }}>
        <CTAAnimationHandler />
        <HeroSection />
        <CompaniesSection />
        <TargetAudienceSection />
        <ReviewsSection />
        <ChallengesSection />
        <MentorsSection />
        <InvestorsSection />
        <VideoTestimonialsSection />
        <FAQSection />
        <Footer />
        <BottomFixedCTA />
      </div>
    </HomeClientWrapper>
  );
}

