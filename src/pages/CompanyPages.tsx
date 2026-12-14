import React from 'react';
import { AboutPageView } from '../components/AboutPageView';
import { TeamPageView } from '../components/TeamPageView';
import { RecognitionPageView } from '../components/RecognitionPageView';
import { InfrastructurePageView } from '../components/InfrastructurePageView';

/* ============================================================================
   PAGE 2: ABOUT / OUR STORY (#/about)
============================================================================ */
export const AboutPage: React.FC = () => <AboutPageView />;

/* ============================================================================
   PAGE 3: OUR TEAM (#/team)
============================================================================ */
export const TeamPage: React.FC = () => <TeamPageView />;

/* ============================================================================
   PAGE 4: RECOGNITION & CERTIFICATIONS (#/recognition)
============================================================================ */
export const RecognitionPage: React.FC = () => <RecognitionPageView />;

/* ============================================================================
   PAGE 5: INFRASTRUCTURE (#/infrastructure)
============================================================================ */
export const InfrastructurePage: React.FC = () => <InfrastructurePageView />;
