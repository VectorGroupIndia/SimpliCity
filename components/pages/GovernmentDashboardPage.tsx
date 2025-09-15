import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Page, UserRole, SubmissionStatus, Submission, Priority, MessageType, DeliveryChannel, TargetDevice } from '../../types';
import { MOCK_SUBMISSIONS } from '../../constants';
import { ShieldCheckIcon, DocumentTextIcon, CheckCircleIcon, SpeakerphoneIcon } from '../ui/Icons';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Modal } from '../ui/Modal';
import { Breadcrumbs } from '../ui/Breadcrumbs';

interface GovernmentDashboardPageProps {
    setPage: (page: Page) => void;
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string; }> = ({ title, value, icon, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <div className={`p-3 rounded-full ${color} mr-4`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-brand-dark">{value}</p>
        </div>
    </div>
);

const BroadcastModal: React.FC<{ isOpen: boolean; onClose: () => void; user: any }> = ({ isOpen, onClose, user }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [messageType, setMessageType] = useState<MessageType>(MessageType.GENERAL);
    const [targetRoles, setTargetRoles] = useState<UserRole[]>([]);
    const [targetZone, setTargetZone] = useState<'All' | string>('All');
    const [targetCategory, setTargetCategory] = useState<'All' | string>('All');
    const [deliveryChannels, setDeliveryChannels] = useState<DeliveryChannel[]>([]);
    const [targetDevices, setTargetDevices] = useState<TargetDevice[]>([]);

    const resetForm = () => {
        setTitle('');
        setContent('');
        setMessageType(MessageType.GENERAL);
        setTargetRoles([]);
        setTargetZone('All');
        setTargetCategory('All');
        setDeliveryChannels([]);
        setTargetDevices([]);
    };
    
    const handleCheckboxChange = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, value: T) => {
        setter(prev => 
            prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const broadcastDetails = {
            title,
            content,
            messageType,
            targetRoles,
            targetZone,
            targetCategory,
            deliveryChannels,
            targetDevices,
            sender: `${user.name}, ${user.department}`
        };
        console.log("Simulating broadcast:", broadcastDetails);
        alert("Broadcast sent successfully! (Check console for details)");
        resetForm();
        onClose();
    };
    
    const audienceRoles = [UserRole.CITIZEN, UserRole.NGO, UserRole.MEDIA, UserRole.HOUSING_SOCIETY, UserRole.SCHOOL];

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Broadcast" size="lg">
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Core Message Fields */}
                <div>
                    <label htmlFor="broadcast-title" className="block text-sm font-medium text-gray-700">Title</label>
                    <input type="text" id="broadcast-title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary" />
                </div>
                <div>
                    <label htmlFor="broadcast-content" className="block text-sm font-medium text-gray-700">Message</label>
                    <textarea id="broadcast-content" rows={4} value={content} onChange={e => setContent(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"></textarea>
                </div>
                 <div>
                    <label htmlFor="broadcast-type" className="block text-sm font-medium text-gray-700">Message Type</label>
                    <select id="broadcast-type" value={messageType} onChange={e => setMessageType(e.target.value as MessageType)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary">
                        {Object.values(MessageType).map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                </div>

                {/* Audience Targeting */}
                <fieldset className="border-t pt-4">
                    <legend className="text-lg font-semibold text-gray-800 mb-2">Audience Targeting</legend>
                    <div className="space-y-4">
                        <div>
                            <p className="block text-sm font-medium text-gray-700 mb-2">Target Audience (By Role)</p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                {audienceRoles.map(role => (
                                    <label key={role} className="flex items-center space-x-2 text-sm">
                                        <input type="checkbox" checked={targetRoles.includes(role)} onChange={() => handleCheckboxChange(setTargetRoles, role)} className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary" />
                                        <span>{role}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="target-zone" className="block text-sm font-medium text-gray-700">Target Zone</label>
                                <select id="target-zone" value={targetZone} onChange={e => setTargetZone(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary">
                                    <option value="All">All Zones</option>
                                    <option value="North Zone">North Zone</option>
                                    <option value="South Zone">South Zone</option>
                                    <option value="East Zone">East Zone</option>
                                    <option value="West Zone">West Zone</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="target-category" className="block text-sm font-medium text-gray-700">Related Category</label>
                                <select id="target-category" value={targetCategory} onChange={e => setTargetCategory(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary">
                                    <option value="All">All Categories</option>
                                    <option>Water</option>
                                    <option>Electricity</option>
                                    <option>Roads & Transport</option>
                                    <option>Sanitation</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </fieldset>

                {/* --- Delivery Channel Targeting ---
                    NOTE: PUSH, SMS, WHATSAPP, and IVR channels are disabled as per current requirements.
                    They are implemented in the UI to showcase future capabilities but are not yet active.
                --- */}
                <fieldset className="border-t pt-4">
                    <legend className="text-lg font-semibold text-gray-800 mb-2">Delivery Channels</legend>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {Object.values(DeliveryChannel).map(channel => {
                            const isDisabled = [
                                DeliveryChannel.PUSH,
                                DeliveryChannel.SMS,
                                DeliveryChannel.WHATSAPP,
                                DeliveryChannel.IVR
                            ].includes(channel);

                            return (
                                <label key={channel} className={`flex items-center space-x-2 text-sm ${isDisabled ? 'opacity-60 cursor-not-allowed' : ''}`}>
                                    <input
                                        type="checkbox"
                                        checked={deliveryChannels.includes(channel)}
                                        onChange={() => !isDisabled && handleCheckboxChange(setDeliveryChannels, channel)}
                                        disabled={isDisabled}
                                        className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary disabled:bg-gray-200"
                                    />
                                    <div className="flex items-center">
                                        <span>{channel}</span>
                                        {isDisabled && <span className="ml-2 text-xs font-semibold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">Coming Soon</span>}
                                    </div>
                                </label>
                            );
                        })}
                    </div>
                </fieldset>
                
                {/* --- Device Targeting --- 
                    NOTE: Public Digital Boards are disabled as per current requirements.
                --- */}
                <fieldset>
                    <legend className="text-base font-medium text-gray-800 mb-2">Target Devices</legend>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {Object.values(TargetDevice).map(device => {
                            const isDisabled = device === TargetDevice.PUBLIC_BOARD;
                            return (
                                <label key={device} className={`flex items-center space-x-2 text-sm ${isDisabled ? 'opacity-60 cursor-not-allowed' : ''}`}>
                                    <input
                                        type="checkbox"
                                        checked={targetDevices.includes(device)}
                                        onChange={() => !isDisabled && handleCheckboxChange(setTargetDevices, device)}
                                        disabled={isDisabled}
                                        className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary disabled:bg-gray-200"
                                    />
                                    <div className="flex items-center">
                                        <span>{device}</span>
                                        {isDisabled && <span className="ml-2 text-xs font-semibold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">Coming Soon</span>}
                                    </div>
                                </label>
                            );
                        })}
                    </div>
                </fieldset>

                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3 pt-4 border-t">
                    <button type="button" onClick={onClose} className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancel</button>
                    <button type="submit" className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-md hover:bg-brand-dark">Send Broadcast</button>
                </div>
            </form>
        </Modal>
    );
};


export const GovernmentDashboardPage: React.FC<GovernmentDashboardPageProps> = ({ setPage }) => {
    const authContext = useContext(AuthContext);
    const { user } = authContext || {};
    const [submissions, setSubmissions] = useState<Submission[]>(MOCK_SUBMISSIONS);
    const [isBroadcastModalOpen, setIsBroadcastModalOpen] = useState(false);

    // --- Access Control ---
    if (!user || user.role !== UserRole.GOVERNMENT_OFFICIAL) {
        return (
            <div className="bg-gray-100 flex-grow flex flex-col items-center justify-center text-center p-4">
                 <div className="bg-white p-10 rounded-lg shadow-md">
                    <ShieldCheckIcon className="mx-auto h-12 w-12 text-red-400" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">Access Denied</h2>
                    <p className="mt-2 text-gray-600">You must be a Government Official to view this dashboard.</p>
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
    const newSubmissions = submissions.filter(s => s.status === SubmissionStatus.SUBMITTED).length;
    const inProgress = submissions.filter(s => s.status === SubmissionStatus.IN_PROGRESS).length;
    const resolved = submissions.filter(s => s.status === SubmissionStatus.RESOLVED).length;
    const submissionsByCategory = submissions.reduce((acc, s) => {
        acc[s.category] = (acc[s.category] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
    const chartData = Object.keys(submissionsByCategory).map(key => ({ name: key, count: submissionsByCategory[key] }));


    // --- Handlers ---
    const handleStatusChange = (submissionId: string, newStatus: SubmissionStatus) => {
        setSubmissions(currentSubmissions =>
            currentSubmissions.map(s =>
                s.id === submissionId ? { ...s, status: newStatus } : s
            )
        );
    };

    const handlePriorityChange = (submissionId: string, newPriority: Priority) => {
        setSubmissions(currentSubmissions =>
            currentSubmissions.map(s =>
                s.id === submissionId ? { ...s, priority: newPriority } : s
            )
        );
    };
    
    const crumbs = [
        { label: 'Home', page: 'home' as Page },
        { label: 'Government Dashboard', page: null },
    ];


    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Breadcrumbs crumbs={crumbs} setPage={setPage} />
                <h1 className="text-3xl font-bold text-brand-dark mt-4 mb-8">Government Official Dashboard</h1>
                <p className="text-gray-600 mb-8 -mt-6">Welcome, {user.name}. Department: <span className="font-semibold">{user.department}</span></p>

                {/* KPI Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <StatCard title="New Submissions" value={newSubmissions.toString()} icon={<DocumentTextIcon className="h-6 w-6 text-yellow-600"/>} color="bg-yellow-100" />
                    <StatCard title="In Progress" value={inProgress.toString()} icon={<ShieldCheckIcon className="h-6 w-6 text-indigo-600"/>} color="bg-indigo-100" />
                    <StatCard title="Resolved This Month" value={resolved.toString()} icon={<CheckCircleIcon className="h-6 w-6 text-green-600"/>} color="bg-green-100" />
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    {/* Chart */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold text-brand-dark mb-4">Submissions by Category</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="count" name="Submissions" fill="#1976D2" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    {/* Broadcast Communication Panel */}
                    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-center">
                        <div className="text-center">
                            <SpeakerphoneIcon className="h-12 w-12 mx-auto text-brand-primary"/>
                             <h2 className="text-xl font-semibold text-brand-dark mt-4 mb-2">Broadcast Communication</h2>
                             <p className="text-sm text-gray-600 mb-6">Send alerts, notices, or updates to targeted groups of citizens, NGOs, or other departments.</p>
                             <button
                                onClick={() => setIsBroadcastModalOpen(true)}
                                className="w-full px-6 py-3 text-lg font-semibold text-white bg-brand-accent rounded-md shadow-lg hover:bg-yellow-400 text-brand-dark transform hover:scale-105 transition-all duration-300"
                            >
                                Create New Broadcast
                            </button>
                        </div>
                    </div>
                </div>


                {/* Submission Management Panel */}
                 <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-brand-dark mb-4">Manage Submissions</h2>
                     <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {submissions.map(s => (
                                     <tr key={s.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{s.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <select
                                                value={s.priority || ''}
                                                onChange={(e) => handlePriorityChange(s.id, e.target.value as Priority)}
                                                className="w-full p-2 text-sm border-gray-300 rounded-md shadow-sm focus:border-brand-secondary focus:ring focus:ring-brand-secondary focus:ring-opacity-50"
                                            >
                                                <option value="" disabled>Set Priority</option>
                                                {Object.values(Priority).map(p => (
                                                    <option key={p} value={p}>{p}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <select
                                                value={s.status}
                                                onChange={(e) => handleStatusChange(s.id, e.target.value as SubmissionStatus)}
                                                className="w-full p-2 text-sm border-gray-300 rounded-md shadow-sm focus:border-brand-secondary focus:ring focus:ring-brand-secondary focus:ring-opacity-50"
                                            >
                                                {Object.values(SubmissionStatus).map(status => (
                                                    <option key={status} value={status}>
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{s.assignedDepartment || 'N/A'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(s.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <BroadcastModal 
                isOpen={isBroadcastModalOpen}
                onClose={() => setIsBroadcastModalOpen(false)}
                user={user}
            />
        </div>
    );
};