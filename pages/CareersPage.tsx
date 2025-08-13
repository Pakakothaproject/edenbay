import React from 'react';
import { PageBanner, CareersSection, RequestQuoteSection } from '../components/Sections';
import { CAREER_OPENINGS } from '../constants';

const CareersPage: React.FC = () => {
  return (
    <>
      <PageBanner title="Careers" imageUrl="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1470&auto=format&fit=crop" />
      <CareersSection openings={CAREER_OPENINGS} />
      <RequestQuoteSection imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1470&auto=format&fit=crop" />
    </>
  );
};

export default CareersPage;