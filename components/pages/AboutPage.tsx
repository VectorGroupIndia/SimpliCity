
import React from 'react';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold tracking-tight text-brand-dark sm:text-5xl">About Civic Voice</h1>
          <p className="mt-6 text-xl text-gray-600">
            Our mission is to foster a more collaborative, transparent, and responsive relationship between citizens and their government.
          </p>
        </div>
        <div className="mt-16 max-w-5xl mx-auto text-lg text-gray-700 space-y-8">
          <p>
            Civic Voice was born from a simple yet powerful idea: that every citizen's voice matters and should be heard. In today's digital age, the channels for communication between the public and government bodies are often fragmented, inefficient, or opaque. This leads to a trust deficit, where citizens feel ignored and officials are overwhelmed with unstructured feedback.
          </p>
          <p>
            We are building a product to solve this core problem. Our platform provides an accessible, trustworthy, and effective communication channel. For citizens, it offers a simple way to report local issues, share ideas, and track the impact of their engagement. For government officials, it provides a powerful suite of tools to gather, analyze, and act on public input, turning raw data into actionable insights.
          </p>
          <div className="bg-brand-light p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Our Core Beliefs</h2>
            <ul className="space-y-4 list-disc list-inside">
              <li><span className="font-semibold">Simplicity:</span> Civic engagement should be easy and accessible to everyone, regardless of their technical skills.</li>
              <li><span className="font-semibold">Transparency:</span> Trust is built when processes are open. We ensure citizens can see what happens after they submit feedback.</li>
              <li><span className="font-semibold">Impact:</span> We are driven by creating real-world change. Our success is measured by solved problems and improved communities.</li>
              <li><span className="font-semibold">Security:</span> We are committed to protecting user data and ensuring privacy. Civic engagement requires a safe and secure environment.</li>
            </ul>
          </div>
          <p>
            Whether you are a citizen wanting to improve your neighborhood, an NGO advocating for systemic change, or a government official dedicated to public service, Civic Voice is your platform for collaborative governance. Join us in building smarter, more responsive, and more engaged communities.
          </p>
        </div>
      </div>
    </div>
  );
};
