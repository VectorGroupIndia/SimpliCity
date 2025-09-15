import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Page, UserRole } from '../../types';
import { ShieldCheckIcon, PencilIcon, BellIcon, LockClosedIcon, CogIcon } from '../ui/Icons';
import { Breadcrumbs } from '../ui/Breadcrumbs';

interface AdminProfileSettingsPageProps {
    setPage: (page: Page) => void;
}

const SettingsToggle: React.FC<{ label: string; description: string; enabled: boolean; onToggle: () => void; }> = ({ label, description, enabled, onToggle }) => (
    <div className="flex items-center justify-between py-3">
        <div>
            <p className="font-medium text-gray-800">{label}</p>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
        <button
            onClick={onToggle}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${enabled ? 'bg-brand-primary' : 'bg-gray-200'}`}
            aria-pressed={enabled}
        >
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
    </div>
);


export const AdminProfileSettingsPage: React.FC<AdminProfileSettingsPageProps> = ({ setPage }) => {
    const authContext = useContext(AuthContext);
    const { user } = authContext || {};

    // --- Settings State ---
    const [platformName, setPlatformName] = useState('Civic Voice');
    const [maintenanceMode, setMaintenanceMode] = useState(false);
    const [enableRegistrations, setEnableRegistrations] = useState(true);
    const [emailOnHighPriority, setEmailOnHighPriority] = useState(true);
    const [weeklySummary, setWeeklySummary] = useState(false);


    // --- Access Control ---
    if (!user || user.role !== UserRole.ADMIN) {
        return (
            <div className="bg-gray-100 flex-grow flex flex-col items-center justify-center text-center p-4">
                 <div className="bg-white p-10 rounded-lg shadow-md">
                    <ShieldCheckIcon className="mx-auto h-12 w-12 text-red-400" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">Access Denied</h2>
                    <p className="mt-2 text-gray-600">You do not have permission to view this page.</p>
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
    
    const handleSaveChanges = () => {
        alert('Settings saved successfully! (Simulation)');
    };

    const crumbs = [
        { label: 'Home', page: 'home' as Page },
        { label: 'Admin Panel', page: 'admin-dashboard' as Page },
        { label: 'Profile & Settings', page: null },
    ];

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Breadcrumbs crumbs={crumbs} setPage={setPage} />
                
                <h1 className="text-3xl font-bold text-brand-dark my-8">Admin Profile & Settings</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="text-center">
                                <img src={user.avatarUrl} alt="Admin Avatar" className="w-24 h-24 rounded-full mx-auto ring-4 ring-brand-light" />
                                <h2 className="text-xl font-bold text-brand-dark mt-4">{user.name}</h2>
                                <p className="text-gray-500">{user.email}</p>
                                <span className="mt-2 inline-block px-3 py-1 text-sm font-semibold rounded-full bg-red-100 text-red-800">{user.role}</span>
                            </div>
                            <div className="mt-6 border-t pt-4 text-sm text-gray-600 space-y-2">
                                <p><strong>Last Login:</strong> {new Date().toLocaleString()}</p>
                                <button className="w-full mt-2 flex items-center justify-center px-4 py-2 text-sm font-semibold text-brand-primary bg-brand-light rounded-md hover:bg-blue-200">
                                    <PencilIcon className="h-4 w-4 mr-2" />
                                    Edit Profile
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Settings */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Platform Settings */}
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="flex items-center text-xl font-semibold text-brand-dark mb-4"><CogIcon className="h-6 w-6 mr-3 text-brand-secondary"/>Platform Settings</h3>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="platformName" className="block text-sm font-medium text-gray-700">Platform Name</label>
                                    <input type="text" id="platformName" value={platformName} onChange={e => setPlatformName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary" />
                                </div>
                                <SettingsToggle label="Maintenance Mode" description="Temporarily disable public access to the platform." enabled={maintenanceMode} onToggle={() => setMaintenanceMode(!maintenanceMode)} />
                                <SettingsToggle label="Enable New Registrations" description="Allow new users to create accounts." enabled={enableRegistrations} onToggle={() => setEnableRegistrations(!enableRegistrations)} />
                            </div>
                        </div>

                        {/* Notification Settings */}
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="flex items-center text-xl font-semibold text-brand-dark mb-2"><BellIcon className="h-6 w-6 mr-3 text-brand-secondary"/>Notification Preferences</h3>
                             <div className="divide-y">
                                <SettingsToggle label="Email on High-Priority Submission" description="Get an email when a submission is flagged as high-priority." enabled={emailOnHighPriority} onToggle={() => setEmailOnHighPriority(!emailOnHighPriority)} />
                                <SettingsToggle label="Receive Weekly Summary Report" description="An overview of platform activity sent to your inbox weekly." enabled={weeklySummary} onToggle={() => setWeeklySummary(!weeklySummary)} />
                            </div>
                        </div>
                        
                        {/* Security Settings */}
                         <div className="bg-white p-6 rounded-lg shadow-md">
                             <h3 className="flex items-center text-xl font-semibold text-brand-dark mb-4"><LockClosedIcon className="h-6 w-6 mr-3 text-brand-secondary"/>Security</h3>
                             <div className="space-y-4">
                                <button onClick={() => alert("Simulating password change flow.")} className="w-full sm:w-auto px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">Change Password</button>
                                <div>
                                    <p className="font-medium text-gray-800">Two-Factor Authentication (2FA)</p>
                                    <p className="text-sm text-gray-500 mb-2">Enhance your account's security.</p>
                                    <button onClick={() => alert("Simulating 2FA setup.")} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">Setup 2FA</button>
                                </div>
                             </div>
                        </div>
                        
                         <div className="flex justify-end">
                            <button onClick={handleSaveChanges} className="px-6 py-3 bg-brand-primary text-white font-semibold rounded-md hover:bg-brand-dark transition-colors">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};