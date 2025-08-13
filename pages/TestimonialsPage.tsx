import React from 'react';
import { PageBanner, TestimonialsSection, RequestQuoteSection } from '../components/Sections';
import { TESTIMONIALS } from '../constants';

const TestimonialsPage: React.FC = () => {
  return (
    <>
      <PageBanner title="Testimonials" imageUrl="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1470&auto=format&fit=crop" />
      <TestimonialsSection testimonials={TESTIMONIALS} />
      <RequestQuoteSection imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1470&auto=format&fit=crop" />
    </>
  );
};

export default TestimonialsPage;