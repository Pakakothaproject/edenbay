import React from 'react';
import { HeroSlider, WelcomeSection, WhatWeDoSection, OurProjectsSection, WhyChooseUsSection, RequestQuoteSection, StatsSection, TestimonialsSection } from '../components/Sections';
import { WHAT_WE_DO_SERVICES, PROJECTS, WHY_CHOOSE_US_FEATURES, STATS, TESTIMONIALS } from '../constants';

const HomePage: React.FC = () => {
  return (
    <>
      <HeroSlider />
      <WelcomeSection
        title="Welcome To Edenbay"
        subtitle="A Legacy of Excellence, Innovation, and Trust"
        content={
          <p>
            For years, Edenbay has been at the forefront of the real estate and construction industry, shaping skylines and building dreams. We believe in crafting more than just structures; we create communities, foster innovation, and uphold an unwavering commitment to quality. Our journey is defined by groundbreaking projects, a dedication to client satisfaction, and a vision for a sustainable future. Explore our legacy and discover why Edenbay is your trusted partner in creating spaces that inspire.
          </p>
        }
        imageUrl="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1032&auto=format&fit=crop"
      />
      <StatsSection stats={STATS} />
      <WhatWeDoSection services={WHAT_WE_DO_SERVICES} />
      <OurProjectsSection projects={PROJECTS.slice(0, 6)} />
      <TestimonialsSection testimonials={TESTIMONIALS} />
      <WhyChooseUsSection features={WHY_CHOOSE_US_FEATURES} />
      <RequestQuoteSection imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1470&auto=format&fit=crop" />
    </>
  );
};

export default HomePage;