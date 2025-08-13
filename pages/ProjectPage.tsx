import React from 'react';
import { PageBanner, OurProjectsSection, RequestQuoteSection } from '../components/Sections';
import { PROJECTS } from '../constants';

const ProjectPage: React.FC = () => {
  return (
    <>
      <PageBanner title="Our Projects" imageUrl="https://images.unsplash.com/photo-1511099233931-4acb386e47b3?q=80&w=1470&auto=format&fit=crop" />
      <OurProjectsSection projects={PROJECTS} />
      <RequestQuoteSection imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1470&auto=format&fit=crop" />
    </>
  );
};

export default ProjectPage;