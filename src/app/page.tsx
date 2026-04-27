"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Award, MapPin, Sparkles, Star, Tv, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="aurora"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Zaya & Ryan’s"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "radial-gradient",
      }}
      title="Abuja’s Premium Destination for Dining & Vibes"
      description="Experience luxury meals, signature cocktails, sports lounge excitement, and unforgettable nights at Zaya & Ryan’s."
      buttons={[
        {
          text: "Reserve a Table",
          href: "#reservation",
        },
        {
          text: "View Menu",
          href: "#menu",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846530-r2vnkp3g.jpg?_wi=1",
          imageAlt: "Luxury dining setting",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-xp4fib0v.jpg?_wi=1",
          imageAlt: "Cocktail bar ambiance",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-xp5j928a.jpg?_wi=1",
          imageAlt: "Sports lounge view",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-hetx5j2p.jpg?_wi=1",
          imageAlt: "Chef-prepared signature meal",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dining-sitting-furniture-set-cafe-restaurant-with-light-colors-big-windows_114579-1522.jpg?_wi=1",
          imageAlt: "Modern interior design",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="More Than a Restaurant"
      description="Zaya & Ryan’s blends upscale dining with vibrant lounge energy to create one of Abuja’s most exciting destinations."
      subdescription="From brunch dates to late-night celebrations, every visit is designed to impress."
      icon={Sparkles}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846530-r2vnkp3g.jpg?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Fine Dining",
          description: "Signature steaks, seafood, pasta, chef-crafted dishes.",
          items: [
            {
              icon: Utensils,
              text: "Curated Menu",
            },
          ],
          reverse: false,
          media: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-xp4fib0v.jpg?_wi=2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846530-r2vnkp3g.jpg?_wi=3",
          imageAlt: "User provided image",
        },
        {
          title: "Lounge & Sports",
          description: "Watch live matches in style with premium ambiance.",
          items: [
            {
              icon: Tv,
              text: "Live Coverage",
            },
          ],
          reverse: true,
          media: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-xp5j928a.jpg?_wi=2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-hetx5j2p.jpg?_wi=2",
          imageAlt: "User provided image",
        },
        {
          title: "Celebrate Moments",
          description: "Birthdays, date nights, business dinners, group hangouts.",
          items: [
            {
              icon: PartyPopper,
              text: "VIP Service",
            },
          ],
          reverse: false,
          media: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-wqtk7p0h.jpg?_wi=1",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/dining-sitting-furniture-set-cafe-restaurant-with-light-colors-big-windows_114579-1522.jpg?_wi=2",
          imageAlt: "User provided image",
        },
      ]}
      title="Unforgettable Experiences"
      description="Tailored moments for every occasion."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Tomahawk Steak",
          price: "₦133,500",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846530-r2vnkp3g.jpg?_wi=4",
        },
        {
          id: "2",
          name: "Boss-Man Combo Platter",
          price: "₦159,000",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-xp4fib0v.jpg?_wi=3",
        },
        {
          id: "3",
          name: "Chicken Alfredo",
          price: "₦28,000",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-xp5j928a.jpg?_wi=3",
        },
        {
          id: "4",
          name: "Grilled Salmon",
          price: "₦52,000",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-hetx5j2p.jpg?_wi=3",
        },
        {
          id: "5",
          name: "Jolly Combo Platter",
          price: "₦75,000",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-wqtk7p0h.jpg?_wi=2",
        },
        {
          id: "6",
          name: "Challenge Burger",
          price: "₦80,000",
          imageSrc: "http://img.b2bpic.net/free-photo/dining-sitting-furniture-set-cafe-restaurant-with-light-colors-big-windows_114579-1522.jpg?_wi=3",
        },
      ]}
      title="Signature Menu"
      description="Bold flavors designed for the discerning palate."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "Premium",
          title: "Atmosphere",
          description: "Elegant luxury interiors",
          icon: Star,
        },
        {
          id: "2",
          value: "Chef",
          title: "Specials",
          description: "Masterfully crafted cuisine",
          icon: Award,
        },
        {
          id: "3",
          value: "Prime",
          title: "Location",
          description: "Wuse II Central Abuja",
          icon: MapPin,
        },
      ]}
      title="Why Choose Us"
      description="Excellence in every detail."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Best upscale dining spot in Abuja. The food, ambiance, and vibes are top-tier. Worth every naira."
      rating={5}
      author="Sarah Johnson"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846530-r2vnkp3g.jpg",
          alt: "Reviewer",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-xp4fib0v.jpg",
          alt: "Reviewer",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-xp5j928a.jpg",
          alt: "Reviewer",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-hetx5j2p.jpg",
          alt: "Reviewer",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846531-wqtk7p0h.jpg",
          alt: "Reviewer",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Where are you located?",
          content: "63 Adetokunbo Ademola Crescent, Wuse II, Abuja.",
        },
        {
          id: "2",
          title: "Do you accept reservations?",
          content: "Yes, we recommend booking in advance, especially on weekends.",
        },
        {
          id: "3",
          title: "Are you open for events?",
          content: "Absolutely, we cater to birthdays, business dinners, and group hangouts.",
        },
      ]}
      title="Gallery & Info"
      description="Visual highlights and key information."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="reservation" data-section="reservation">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "1",
          badge: "Elite",
          price: "Reserve",
          subtitle: "Premium Table",
          features: [
            "Concierge Booking",
            "Best View",
            "VIP Service",
          ],
        },
      ]}
      title="Reserve Your Table"
      description="Seats fill quickly. Book your premium spot today."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch"
      description="We are ready to assist you with your booking."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxQZqI9CTDF7gNOpJmsgcX8aJT/uploaded-1777324846530-r2vnkp3g.jpg?_wi=5"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Zaya & Ryan’s"
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "0916 899 6280",
              href: "tel:09168996280",
            },
            {
              label: "Wuse II, Abuja",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
