import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Page, UserRole, Submission } from '../../types';
import { MOCK_SUBMISSIONS } from '../../constants';
import { ShieldCheckIcon, SpeakerphoneIcon, ThumbsUpIcon } from '../ui/Icons';
import { SubmissionCard } from '../dashboard/SubmissionCard';
import { Breadcrumbs } from '../ui/Breadcrumbs';

interface CommunityDashboardPageProps {
    setPage: (page: Page) => void;
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <div className="p-3 rounded-full bg-brand-light text-brand-primary mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-brand-dark">{value}</p>
        </div>
    </div>
);

const communityRoles = [UserRole.NGO, UserRole.CSR, UserRole.HOUSING_SOCIETY, UserRole.COMMUNITY_LEADER];

export const CommunityDashboardPage: React.FC<CommunityDashboardPageProps> = ({ setPage }) => {
    const authContext = useContext(AuthContext);
    const { user } = authContext || {};

    // --- Access Control ---
    if (!user || !communityRoles.includes(user.role)) {
        return (
            <div className="bg-gray-100 flex-grow flex flex-col items-center justify-center text-center p-4">
                <div className="bg-white p-10 rounded-lg shadow-md">
                    <ShieldCheckIcon className="mx-auto h-12 w-12 text-red-400" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">Access Denied</h2>
                    <p className="mt-2 text-gray-600">This dashboard is for community representatives only.</p>
                    <button
                        onClick={() => setPage('home')}
                        className="mt-6 px-6 py-2 text-sm font-semibold text-white bg-brand-primary rounded-md hover:bg-brand-dark transition-colors"
                    >
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    // --- Data Calculation ---
    const userCampaigns = MOCK_SUBMISSIONS.filter(s => s.author.id === user.id && s.submissionType === 'Campaign');
    const totalSupporters = userCampaigns.reduce((sum, campaign) => sum + campaign.upvotes, 0);

    const crumbs = [
        { label: 'Home', page: 'home' as Page },
        { label: 'Community Dashboard', page: null },
    ];

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Breadcrumbs crumbs={crumbs} setPage={setPage} />
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 mt-4">
                    <div>
                        <h1 className="text-3xl font-bold text-brand-dark">Community & Campaign Dashboard</h1>
                        <p className="text-gray-600 mt-1">Welcome, {user.name} ({user.role})</p>
                    </div>
                     <button
                        onClick={() => setPage('submissions')}
                        className="mt-4 sm:mt-0 flex items-center justify-center w-full sm:w-auto px-4 py-2 text-base sm:px-6 sm:py-3 sm:text-lg font-semibold text-white bg-brand-accent rounded-md shadow-lg hover:bg-yellow-400 text-brand-dark transform hover:scale-105 transition-all duration-300"
                    >
                        Propose a New Campaign
                    </button>
                </div>
                
                {/* KPI Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    <StatCard title="Your Active Campaigns" value={userCampaigns.length.toString()} icon={<SpeakerphoneIcon />} />
                    <StatCard title="Total Supporters (Upvotes)" value={totalSupporters.toLocaleString()} icon={<ThumbsUpIcon />} />
                </div>
                
                {/* Campaigns List */}
                <div>
                    <h2 className="text-2xl font-semibold text-brand-dark mb-4">Your Campaigns</h2>
                    {userCampaigns.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {userCampaigns.map((campaign) => (
                                <SubmissionCard key={campaign.id} submission={campaign} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white p-8 rounded-lg shadow-md text-center">
                            <p className="text-gray-500">You have not created any campaigns yet. Click the button above to get started!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};