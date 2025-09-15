import React from 'react';
import { POLICIES } from '../../constants';

type PolicyKey = keyof typeof POLICIES;

interface PolicyDisplayPageProps {
  policyKey: PolicyKey;
}

export const PolicyDisplayPage: React.FC<PolicyDisplayPageProps> = ({ policyKey }) => {
  const policy = POLICIES[policyKey];

  if (!policy) {
    return (
      <div className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-brand-dark">Policy Not Found</h1>
          <p className="mt-6 text-xl text-gray-600">
            The requested policy could not be found. Please check the URL and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight text-brand-dark sm:text-5xl text-center mb-12">
            {policy.title}
          </h1>
          <div className="prose lg:prose-lg max-w-none text-gray-700 space-y-6">
            <p className="whitespace-pre-line">{policy.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
