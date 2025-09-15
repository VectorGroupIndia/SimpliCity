import React, { useState } from 'react';
import { PUBLIC_INFO_CATEGORIES, LOCALITY_DATA } from '../../constants';
import { ChevronDownIcon, UsersIcon, GlobeAltIcon, BookOpenIcon, CurrencyRupeeIcon, CheckCircleIcon, PhoneIcon, SearchIcon, ShieldExclamationIcon, LeafIcon, SchoolIcon, HospitalIcon } from '../ui/Icons';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AccordionItemProps {
    title: string;
    description: string;
    content: string;
    isOpen: boolean;
    onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, description, content, isOpen, onClick }) => (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
        <h2>
            <button
                type="button"
                className="flex items-center justify-between w-full p-6 font-medium text-left text-gray-700 bg-gray-50 hover:bg-gray-100"
                onClick={onClick}
                aria-expanded={isOpen}
            >
                <div>
                    <span className="text-lg text-brand-dark">{title}</span>
                    <p className="text-sm text-gray-500 mt-1">{description}</p>
                </div>
                <ChevronDownIcon
                    className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
        </h2>
        {isOpen && (
            <div className="p-6 bg-white border-t border-gray-200">
                <p className="text-gray-600 whitespace-pre-line">{content}</p>
            </div>
        )}
    </div>
);

const getCrimeRateColor = (rate: string) => {
    switch (rate.toLowerCase()) {
        case 'low': return 'text-green-600';
        case 'medium': return 'text-yellow-600';
        case 'high': return 'text-red-600';
        default: return 'text-gray-600';
    }
};

const NeighborhoodProfileCard: React.FC<{ locality: any }> = ({ locality }) => {
    const COLORS = ['#0D47A1', '#1976D2', '#FFC107', '#4CAF50', '#8BC34A'];
    
    const StatItem: React.FC<{ icon: React.ReactNode; label: string; value: string; valueColor?: string }> = ({ icon, label, value, valueColor = 'text-brand-dark' }) => (
        <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex-shrink-0 text-brand-primary">{icon}</div>
            <div className="ml-4">
                <p className="text-sm text-gray-500">{label}</p>
                <p className={`font-bold text-lg ${valueColor}`}>{value}</p>
            </div>
        </div>
    );

    const amenityStats = [
      { icon: <UsersIcon className="h-7 w-7"/>, label: "Population", value: locality.profile.population },
      { icon: <ShieldExclamationIcon className="h-7 w-7"/>, label: "Crime Rate", value: locality.profile.crimeRate, color: getCrimeRateColor(locality.profile.crimeRate) },
      { icon: <GlobeAltIcon className="h-7 w-7"/>, label: "Connectivity", value: locality.profile.connectivity },
      { icon: <LeafIcon className="h-7 w-7"/>, label: "Gardens / Parks", value: `${locality.profile.amenities.gardens} sites` },
      { icon: <SchoolIcon className="h-7 w-7"/>, label: "Schools", value: `${locality.profile.amenities.schools} institutions` },
      { icon: <HospitalIcon className="h-7 w-7"/>, label: "Hospitals", value: `${locality.profile.amenities.hospitals} facilities` },
    ];
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col">
            <h3 className="text-2xl font-bold text-brand-dark mb-6">Neighborhood Profile: {locality.name}</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {amenityStats.map(stat => (
                    <StatItem key={stat.label} icon={stat.icon} label={stat.label} value={stat.value} valueColor={stat.color} />
                ))}
            </div>

            <div className="border-t pt-4 mt-auto">
                <h4 className="font-semibold text-gray-800 mb-2 text-center">Employment Sectors</h4>
                <div style={{ width: '100%', height: 200 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Tooltip formatter={(value, name) => [`${value}%`, name]} />
                            <Pie data={locality.profile.employmentSectors} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8">
                                {locality.profile.employmentSectors.map((entry: any, index: number) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};


const LocalServicesCard: React.FC<{ locality: any }> = ({ locality }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg h-full">
        <h3 className="text-xl font-semibold text-brand-dark mb-4">Key Services in {locality.name}</h3>
        <ul className="space-y-4">
            {locality.services.map((service: any) => (
                <li key={service.name} className="flex items-start">
                    <div className="flex-shrink-0 mt-1"><CheckCircleIcon className="h-5 w-5 text-green-500"/></div>
                    <div className="ml-3">
                        <p className="font-semibold text-gray-800">{service.name}</p>
                        <div className="text-sm text-gray-600">
                            {service.contact && <div className="flex items-center mt-1"><PhoneIcon className="h-4 w-4 mr-2 text-gray-400"/><span>{service.contact}</span></div>}
                            {service.link && <a href={service.link} className="flex items-center mt-1 text-brand-secondary hover:underline"><GlobeAltIcon className="h-4 w-4 mr-2 text-gray-400"/><span>{service.linkText}</span></a>}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);


export const PublicDashboardPage: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState<any | null | 'not_found'>(null);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const query = searchQuery.trim().toLowerCase();
        if (!query) return;

        const result = LOCALITY_DATA.find(locality => 
            locality.searchKeys.includes(query)
        );
        
        setSearchResult(result || 'not_found');
    };

    return (
        <div className="bg-brand-light min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-brand-dark">Public Information Dashboard</h1>
                    <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                        Access official information, neighborhood profiles, and local service directories.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-4">
                     {PUBLIC_INFO_CATEGORIES.map((item, index) => (
                        <AccordionItem
                            key={index}
                            title={item.title}
                            description={item.description}
                            content={item.details}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>

                <div className="border-t border-gray-300 my-12"></div>

                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-brand-dark text-center mb-4">Explore Your Neighborhood</h2>
                    <p className="text-center text-gray-600 mb-8">Enter a locality or pincode to view detailed profiles and local service information.</p>
                    
                    <form onSubmit={handleSearch} className="flex gap-2 max-w-lg mx-auto mb-10">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="e.g., Akurdi or 411035"
                            className="flex-grow px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-brand-primary focus:border-brand-primary"
                            aria-label="Search for a locality or pincode"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 font-semibold rounded-lg shadow-md transition-colors bg-brand-primary text-white hover:bg-brand-dark flex items-center"
                        >
                           <SearchIcon className="h-5 w-5 mr-2" />
                           Search
                        </button>
                    </form>
                    
                    {searchResult === 'not_found' && (
                         <div className="text-center py-10 px-6 bg-white rounded-lg shadow-md">
                            <p className="text-red-600 font-semibold">No data found for "{searchQuery}".</p>
                            <p className="text-gray-500 mt-2">Please try another locality or pincode. (Hint: try 'Akurdi', '411035', or 'Koramangala')</p>
                        </div>
                    )}

                    {searchResult && searchResult !== 'not_found' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in mt-8">
                           <NeighborhoodProfileCard locality={searchResult} />
                           <LocalServicesCard locality={searchResult} />
                        </div>
                    )}
                </div>
            </div>
            {/* Add a simple fade-in animation */}
            <style>{`
                .animate-fade-in {
                    animation: fadeIn 0.5s ease-in-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};