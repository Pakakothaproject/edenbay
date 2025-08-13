import React from 'react';
import { PageBanner, WelcomeSection, WhyChooseUsSection, RequestQuoteSection, StatsSection } from '../components/Sections';
import { WHY_CHOOSE_US_FEATURES, STATS } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <>
      <PageBanner title="About Us" imageUrl="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop" />
      <WelcomeSection
        title="Welcome To Edenbay"
        subtitle="A Legacy of Excellence, Innovation, and Trust"
        content={
          <>
            <p>For years, Edenbay has been at the forefront of the real estate and construction industry, shaping skylines and building dreams. We believe in crafting more than just structures; we create communities, foster innovation, and uphold an unwavering commitment to quality. Our journey is defined by groundbreaking projects, a dedication to client satisfaction, and a vision for a sustainable future. Explore our legacy and discover why Edenbay is your trusted partner in creating spaces that inspire.</p>
            <div className="mt-8 space-y-6">
                <div>
                    <h4 className="text-xl font-bold text-slate-800">Our Vision</h4>
                    <p className="mt-2 text-slate-600">To be the leading real estate and construction company, recognized for our innovative designs, unparalleled quality, and unwavering commitment to sustainable development.</p>
                </div>
                <div>
                    <h4 className="text-xl font-bold text-slate-800">Our Mission</h4>
                    <p className="mt-2 text-slate-600">To create exceptional living and working spaces that enhance the quality of life, contribute to community growth, and set new benchmarks for excellence in the industry.</p>
                </div>
            </div>
          </>
        }
        imageUrl="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1470&auto=format&fit=crop"
      />
      <StatsSection stats={STATS} />
      <WhyChooseUsSection features={WHY_CHOOSE_US_FEATURES} />
      <RequestQuoteSection imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1470&auto=format&fit=crop" />
    </>
  );
};

export default AboutPage;