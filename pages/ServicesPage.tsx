import React from 'react';
import { PageBanner, WhatWeDoSection, WhyChooseUsSection, RequestQuoteSection } from '../components/Sections';
import { WHAT_WE_DO_SERVICES, WHY_CHOOSE_US_FEATURES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <>
      <PageBanner title="Our Services" imageUrl="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1470&auto=format&fit=crop" />
      <WhatWeDoSection services={WHAT_WE_DO_SERVICES} showImages={true} />
      <WhyChooseUsSection features={WHY_CHOOSE_US_FEATURES} />
      <RequestQuoteSection imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1470&auto=format&fit=crop" />
    </>
  );
};

export default ServicesPage;