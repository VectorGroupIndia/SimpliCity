
import React from 'react';
import { Page } from '../../types';

interface HomePageProps {
  setPage: (page: Page) => void;
}

const HeroSection: React.FC<HomePageProps> = ({ setPage }) => (
  <div className="bg-brand-light">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-brand-dark tracking-tight">
        Your Voice, Our City's Future.
      </h1>
      <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
        A civic tech platform that connects citizens and government for transparent problem-solving and participatory governance.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
        <button
          onClick={() => setPage('submissions')}
          className="w-full sm:w-auto px-6 py-2 text-base sm:px-8 sm:py-3 sm:text-lg font-semibold text-brand-primary bg-white border-2 border-brand-primary rounded-md shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
        >
          Submit an Issue
        </button>
      </div>
    </div>
  </div>
);

const FeaturesSection: React.FC = () => {
    const features = [
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        ),
        title: 'Simple Citizen Input',
        description: 'Easily submit your concerns and ideas using text, photos, or voice notes. Our streamlined process makes your voice heard in minutes.',
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
        ),
        title: 'Government Dashboards',
        description: 'Officials get access to powerful dashboards with categorized feedback, analytics, and reporting tools to prioritize and act on issues effectively.',
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
        ),
        title: 'Complete Transparency',
        description: 'Track the status of your submissions in real-time. Receive notifications as your issue moves from submission to resolution.',
      },
    ];

    return (
        <div className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-brand-dark">How It Works</h2>
                    <p className="mt-4 text-lg text-gray-600">A simple, transparent process for civic engagement.</p>
                </div>
                <div className="mt-16 grid gap-12 md:grid-cols-3">
                    {features.map((feature) => (
                        <div key={feature.title} className="text-center p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                            <div className="flex justify-center items-center mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-brand-dark">{feature.title}</h3>
                            <p className="mt-2 text-gray-500">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const HomePage: React.FC<HomePageProps> = ({ setPage }) => {
  return (
    <>
      <HeroSection setPage={setPage} />
      <FeaturesSection />
    </>
  );
};
