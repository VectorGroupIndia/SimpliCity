import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Page, UserRole, SubmissionStatus, Submission, User, MessageType, DeliveryChannel, TargetDevice } from '../../types';
import { PREDEFINED_USERS, MOCK_SUBMISSIONS } from '../../constants';
import {
    ShieldCheckIcon,
    UserGroupIcon,
    DocumentDuplicateIcon,
    SpeakerphoneIcon,
    CheckCircleIcon,
    PencilIcon,
    TrashIcon,
    CogIcon,
    BuildingOfficeIcon,
    ChatBubbleLeftEllipsisIcon,
    MapPinIcon,
    TwitterIcon,
    LinkIcon,
    RssIcon,
    ClipboardListIcon
} from '../ui/Icons';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { Modal } from '../ui/Modal';

interface AdminDashboardPageProps {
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

const AdminBroadcastModal: React.FC<{ isOpen: boolean; onClose: () => void; user: User }> = ({ isOpen, onClose, user }) => {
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
            sender: `${user.name}, Platform Administration`
        };
        console.log("Simulating broadcast from Admin Panel:", broadcastDetails);
        alert("Broadcast sent successfully! (Check console for details)");
        resetForm();
        onClose();
    };
    
    const audienceRoles = [UserRole.CITIZEN, UserRole.NGO, UserRole.MEDIA, UserRole.HOUSING_SOCIETY, UserRole.SCHOOL, UserRole.GOVERNMENT_OFFICIAL];

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Broadcast" size="lg">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="admin-broadcast-title" className="block text-sm font-medium text-gray-700">Title</label>
                    <input type="text" id="admin-broadcast-title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary" />
                </div>
                <div>
                    <label htmlFor="admin-broadcast-content" className="block text-sm font-medium text-gray-700">Message</label>
                    <textarea id="admin-broadcast-content" rows={4} value={content} onChange={e => setContent(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"></textarea>
                </div>
                 <div>
                    <label htmlFor="admin-broadcast-type" className="block text-sm font-medium text-gray-700">Message Type</label>
                    <select id="admin-broadcast-type" value={messageType} onChange={e => setMessageType(e.target.value as MessageType)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary">
                        {Object.values(MessageType).map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                </div>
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
                        <div>
                            <label htmlFor="admin-target-zone" className="block text-sm font-medium text-gray-700">Target Zone</label>
                            <select id="admin-target-zone" value={targetZone} onChange={e => setTargetZone(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary">
                                <option value="All">All Zones</option>
                                <option value="North Zone">North Zone</option>
                                <option value="South Zone">South Zone</option>
                                <option value="East Zone">East Zone</option>
                                <option value="West Zone">West Zone</option>
                            </select>
                        </div>
                    </div>
                </fieldset>
                <fieldset className="border-t pt-4">
                    <legend className="text-lg font-semibold text-gray-800 mb-2">Delivery Channels</legend>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {Object.values(DeliveryChannel).map(channel => {
                            const isDisabled = [DeliveryChannel.PUSH, DeliveryChannel.SMS, DeliveryChannel.WHATSAPP, DeliveryChannel.IVR].includes(channel);
                            return (
                                <label key={channel} className={`flex items-center space-x-2 text-sm ${isDisabled ? 'opacity-60 cursor-not-allowed' : ''}`}>
                                    <input type="checkbox" checked={deliveryChannels.includes(channel)} onChange={() => !isDisabled && handleCheckboxChange(setDeliveryChannels, channel)} disabled={isDisabled} className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary disabled:bg-gray-200" />
                                    <span>{channel}{isDisabled && <span className="ml-1 text-xs text-gray-400">(Soon)</span>}</span>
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

const MapBroadcastModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Map-Based Broadcast" size="xl">
            <div className="flex flex-col md:flex-row md:space-x-6 h-[70vh]">
                {/* Left side: Form */}
                <div className="md:w-1/3 flex-shrink-0 space-y-4 overflow-y-auto pr-4">
                    <div className="p-4 border rounded-md">
                        <h3 className="font-semibold text-lg mb-2 text-gray-800">Create Message</h3>
                        <div className="space-y-3 text-sm">
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>High priority message</span>
                            </label>
                            <div>
                                <label className="block font-medium text-gray-700">Title</label>
                                <input type="text" defaultValue="BUILDING FIRE" className="mt-1 block w-full px-2 py-1.5 border border-gray-300 rounded-md shadow-sm focus:ring-brand-secondary focus:border-brand-secondary"/>
                            </div>
                            <div>
                                <label className="block font-medium text-gray-700">Body</label>
                                <textarea rows={5} className="mt-1 block w-full px-2 py-1.5 border border-gray-300 rounded-md shadow-sm focus:ring-brand-secondary focus:border-brand-secondary">There is a fire at the office located at Turk Street. Evacuate the building now. Do not use the elevator. Immediately evacuate to your assigned assembly location. Please follow the instructions to confirm your receipt of this message.</textarea>
                            </div>
                             <label className="flex items-center space-x-2">
                                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>Include a Voice Recording</span>
                            </label>
                             <label className="flex items-center space-x-2">
                                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>Save this as a message template</span>
                            </label>
                        </div>
                    </div>

                    <div className="p-4 border rounded-md">
                        <h3 className="font-semibold text-lg mb-2 text-gray-800">Message type</h3>
                        <div className="flex space-x-4">
                             <label className="flex items-center space-x-1.5">
                                <input type="radio" name="message-type" defaultChecked className="h-4 w-4 border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>Standard</span>
                            </label>
                             <label className="flex items-center space-x-1.5">
                                <input type="radio" name="message-type" className="h-4 w-4 border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>Polling</span>
                            </label>
                             <label className="flex items-center space-x-1.5">
                                <input type="radio" name="message-type" className="h-4 w-4 border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>Conference Bridge</span>
                            </label>
                        </div>
                    </div>
                    
                    <div className="p-4 border rounded-md">
                         <h3 className="font-semibold text-lg mb-2 text-gray-800">Publishing Options</h3>
                         <div className="space-y-3 text-sm">
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>Everbridge Network</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>CMAS/WEA</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-secondary"/>
                                <span>Alertus</span>
                            </label>
                            <div>
                               <label className="block font-medium text-gray-700">Web Posting</label>
                               <input type="text" className="mt-1 block w-full px-2 py-1.5 border border-gray-300 rounded-md shadow-sm focus:ring-brand-secondary focus:border-brand-secondary"/>
                            </div>
                            <div>
                                <label className="block font-medium text-gray-700">Alertus Settings</label>
                                <select className="mt-1 block w-full px-2 py-1.5 border border-gray-300 bg-white rounded-md shadow-sm focus:ring-brand-secondary focus:border-brand-secondary">
                                    <option>Select...</option>
                                </select>
                            </div>
                         </div>
                    </div>
                </div>
                {/* Right side: Map */}
                <div className="md:w-2/3 flex flex-col flex-grow relative bg-gray-200 rounded-md overflow-hidden">
                    <div className="bg-gray-800 text-white p-2 flex justify-between items-center">
                        <span className="font-semibold text-sm">Select Contacts: You've selected 33 contact(s)</span>
                        <button className="bg-yellow-500 text-black text-sm font-bold px-3 py-1.5 rounded hover:bg-yellow-400">
                            New Notification
                        </button>
                    </div>
                    <div className="absolute left-2 top-12 z-10 bg-white rounded-md shadow-lg border flex flex-col items-center p-1 space-y-1">
                       <button className="p-2 hover:bg-gray-100 rounded-md text-gray-600"><TwitterIcon /></button>
                       <button className="p-2 hover:bg-gray-100 rounded-md text-gray-600"><LinkIcon /></button>
                       <button className="p-2 hover:bg-gray-100 rounded-md text-gray-600"><RssIcon /></button>
                    </div>
                    <div className="flex-grow bg-cover bg-center" style={{ backgroundImage: "url('https://i.imgur.com/5uD8m8G.png')" }}>
                        {/* This div is now the map background */}
                    </div>
                </div>
            </div>
             <div className="mt-6 flex justify-end space-x-3 pt-4 border-t">
                <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancel</button>
                <button type="submit" onClick={() => { alert('Message Sent!'); onClose(); }} className="px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-md hover:bg-brand-dark">Send Message</button>
            </div>
        </Modal>
    );
};


const DEPARTMENTS: Exclude<User['department'], undefined>[] = ['Water', 'Electricity', 'Fire', 'Police', 'Traffic Police', 'Administration', 'Cleaning'];

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ setPage }) => {
    const authContext = useContext(AuthContext);
    const { user } = authContext || {};
    const [submissions, setSubmissions] = useState<Submission[]>(MOCK_SUBMISSIONS);
    
    // --- Modal State ---
    const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
    const [isBroadcastModalOpen, setIsBroadcastModalOpen] = useState(false);
    const [isMapBroadcastModalOpen, setIsMapBroadcastModalOpen] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [assignedDepartment, setAssignedDepartment] = useState<string>('');


    // --- Access Control ---
    if (!user || user.role !== UserRole.ADMIN) {
        return (
            <div className="bg-gray-100 flex-grow flex flex-col items-center justify-center text-center p-4">
                 <div className="bg-white p-10 rounded-lg shadow-md">
                    <ShieldCheckIcon className="mx-auto h-12 w-12 text-red-400" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">Access Denied</h2>
                    <p className="mt-2 text-gray-600">You do not have permission to view the admin dashboard.</p>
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
    
    // --- Dashboard Data Calculation ---
    const totalUsers = PREDEFINED_USERS.length;
    const totalSubmissions = submissions.length;
    const activeCampaigns = submissions.filter(s => s.submissionType === 'Campaign').length;
    const resolvedIssues = submissions.filter(s => s.status === SubmissionStatus.RESOLVED).length;
    const resolutionRate = totalSubmissions > 0 ? ((resolvedIssues / totalSubmissions) * 100).toFixed(0) + '%' : 'N/A';
    
    // --- Status and Action Handlers ---
    const handleStatusChange = (submissionId: string, newStatus: SubmissionStatus) => {
        setSubmissions(currentSubmissions =>
            currentSubmissions.map(s =>
                s.id === submissionId ? { ...s, status: newStatus } : s
            )
        );
    };

    const closeModal = () => {
        setSelectedSubmission(null);
        setIsDeleteModalOpen(false);
        setIsAssignModalOpen(false);
        setIsCommentModalOpen(false);
    };

    const openDeleteModal = (submission: Submission) => {
        setSelectedSubmission(submission);
        setIsDeleteModalOpen(true);
    };

    const openAssignModal = (submission: Submission) => {
        setSelectedSubmission(submission);
        setAssignedDepartment(submission.assignedDepartment || '');
        setIsAssignModalOpen(true);
    };

    const openCommentModal = (submission: Submission) => {
        setSelectedSubmission(submission);
        setCommentText('');
        setIsCommentModalOpen(true);
    };

    const handleDelete = () => {
        if (!selectedSubmission) return;
        setSubmissions(prev => prev.filter(s => s.id !== selectedSubmission.id));
        closeModal();
    };

    const handleAssign = () => {
        if (!selectedSubmission || !assignedDepartment) return;
        setSubmissions(prev => prev.map(s => s.id === selectedSubmission.id ? { ...s, assignedDepartment } : s));
        closeModal();
    };

    const handleComment = () => {
        if (!selectedSubmission || !commentText.trim()) return;
        const newComment = {
            comment: commentText,
            author: { name: user!.name, department: "Platform Administration" },
            date: new Date().toISOString(),
        };
        setSubmissions(prev => prev.map(s => s.id === selectedSubmission.id ? { ...s, officialComments: [...(s.officialComments || []), newComment] } : s));
        closeModal();
    };
    
    const crumbs = [
        { label: 'Home', page: 'home' as Page },
        { label: 'Admin Panel', page: null },
    ];

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Breadcrumbs crumbs={crumbs} setPage={setPage} />
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 mt-4">
                    <div className="flex items-center mb-4 sm:mb-0">
                        <ShieldCheckIcon className="h-8 w-8 text-brand-primary mr-3" />
                        <h1 className="text-3xl font-bold text-brand-dark">Platform Admin Panel</h1>
                    </div>
                    <button
                        onClick={() => setPage('admin-profile-settings')}
                        className="flex items-center justify-center w-full sm:w-auto px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition-colors"
                    >
                        <CogIcon className="h-5 w-5 mr-2" />
                        Profile & Settings
                    </button>
                </div>

                {/* KPI Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard title="Total Users" value={totalUsers.toString()} icon={<UserGroupIcon className="h-6 w-6 text-blue-600"/>} color="bg-blue-100" />
                    <StatCard title="Total Submissions" value={totalSubmissions.toString()} icon={<DocumentDuplicateIcon className="h-6 w-6 text-yellow-600"/>} color="bg-yellow-100" />
                    <StatCard title="Active Campaigns" value={activeCampaigns.toString()} icon={<SpeakerphoneIcon className="h-6 w-6 text-purple-600"/>} color="bg-purple-100" />
                    <StatCard title="Resolution Rate" value={resolutionRate} icon={<CheckCircleIcon className="h-6 w-6 text-green-600"/>} color="bg-green-100" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    {/* Broadcast Management Panel */}
                    <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold text-brand-dark mb-4">Broadcast Tools</h2>
                        <div className="flex flex-col items-start space-y-4">
                            <p className="text-sm text-gray-600">
                                Send targeted announcements, alerts, or emergency notifications to platform users.
                            </p>
                            <button
                                onClick={() => setIsBroadcastModalOpen(true)}
                                className="w-full flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-brand-primary rounded-md shadow-sm hover:bg-brand-dark transition-colors"
                            >
                                <SpeakerphoneIcon className="h-5 w-5 mr-2" />
                                Create New Broadcast
                            </button>
                             <button
                                onClick={() => setIsMapBroadcastModalOpen(true)}
                                className="w-full flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-brand-secondary rounded-md shadow-sm hover:bg-blue-700 transition-colors"
                            >
                                <MapPinIcon className="h-5 w-5 mr-2" />
                                Create Message on Map
                            </button>
                        </div>
                    </div>
                    
                    {/* System Tools Panel */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold text-brand-dark mb-4">System Tools</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             <div className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex items-center">
                                    <ClipboardListIcon className="h-8 w-8 text-brand-primary" />
                                    <div className="ml-4">
                                        <h3 className="font-semibold text-gray-800">Audit Log</h3>
                                        <p className="text-sm text-gray-500">Review all administrative actions.</p>
                                    </div>
                                </div>
                                <button onClick={() => setPage('audit-log')} className="mt-4 w-full text-sm font-semibold text-brand-primary hover:underline">
                                    View Logs
                                </button>
                            </div>
                             <div className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex items-center">
                                    <CogIcon className="h-8 w-8 text-brand-primary" />
                                    <div className="ml-4">
                                        <h3 className="font-semibold text-gray-800">Platform Settings</h3>
                                        <p className="text-sm text-gray-500">Configure global application settings.</p>
                                    </div>
                                </div>
                                <button onClick={() => setPage('admin-profile-settings')} className="mt-4 w-full text-sm font-semibold text-brand-primary hover:underline">
                                    Go to Settings
                                </button>
                            </div>
                        </div>
                    </div>
                </div>


                {/* User Management Table */}
                <div className="bg-white p-6 rounded-lg shadow-md mb-12">
                    <h2 className="text-xl font-semibold text-brand-dark mb-4">User Management</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {PREDEFINED_USERS.map(u => (
                                    <tr key={u.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10">
                                                    <img className="h-10 w-10 rounded-full" src={u.avatarUrl} alt="" />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">{u.name}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.role}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                            <button onClick={() => alert(`Simulating edit for user: ${u.name}`)} className="text-indigo-600 hover:text-indigo-900 p-1"><PencilIcon /></button>
                                            <button onClick={() => alert(`Simulating deactivation for user: ${u.name}`)} className="text-red-600 hover:text-red-900 p-1"><TrashIcon /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                {/* Submission Management Panel */}
                 <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-brand-dark mb-4">Submission Management Panel</h2>
                     <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {submissions.map(s => (
                                     <tr key={s.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate">{s.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{s.author.name}</td>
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
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(s.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-1">
                                            <button onClick={() => openCommentModal(s)} className="text-gray-500 hover:text-brand-primary p-1 rounded-full transition-colors" title="Add Comment"><ChatBubbleLeftEllipsisIcon /></button>
                                            <button onClick={() => openAssignModal(s)} className="text-gray-500 hover:text-brand-primary p-1 rounded-full transition-colors" title="Assign Department"><BuildingOfficeIcon /></button>
                                            <button onClick={() => openDeleteModal(s)} className="text-red-500 hover:text-red-700 p-1 rounded-full transition-colors" title="Delete Submission"><TrashIcon /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modals for actions */}
            <Modal isOpen={isDeleteModalOpen} onClose={closeModal} title="Confirm Deletion">
                <p>Are you sure you want to delete the submission: <strong className="font-semibold text-brand-dark">"{selectedSubmission?.title}"</strong>? This action cannot be undone.</p>
                <div className="flex justify-end space-x-3 mt-6">
                    <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancel</button>
                    <button onClick={handleDelete} className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700">Delete</button>
                </div>
            </Modal>

            <Modal isOpen={isAssignModalOpen} onClose={closeModal} title={`Assign Department`}>
                <p className="mb-4">Select a department for: <strong className="font-semibold text-brand-dark">"{selectedSubmission?.title}"</strong></p>
                <form onSubmit={(e) => { e.preventDefault(); handleAssign(); }}>
                    <div>
                        <label htmlFor="assign-dept" className="block text-sm font-medium text-gray-700">Department</label>
                        <select id="assign-dept" value={assignedDepartment} onChange={e => setAssignedDepartment(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary">
                            <option value="" disabled>Select a department</option>
                            {DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                        </select>
                    </div>
                    <div className="flex justify-end space-x-3 mt-6">
                        <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-md hover:bg-brand-dark">Assign</button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isCommentModalOpen} onClose={closeModal} title={`Add Comment`}>
                <p className="mb-4">Add an official comment to: <strong className="font-semibold text-brand-dark">"{selectedSubmission?.title}"</strong></p>
                <form onSubmit={(e) => { e.preventDefault(); handleComment(); }}>
                    <div>
                        <label htmlFor="comment-text" className="block text-sm font-medium text-gray-700">Official Comment</label>
                        <textarea id="comment-text" value={commentText} onChange={e => setCommentText(e.target.value)} required rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"></textarea>
                    </div>
                    <div className="flex justify-end space-x-3 mt-6">
                        <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-md hover:bg-brand-dark">Add Comment</button>
                    </div>
                </form>
            </Modal>

            <AdminBroadcastModal
                isOpen={isBroadcastModalOpen}
                onClose={() => setIsBroadcastModalOpen(false)}
                user={user}
            />

            <MapBroadcastModal
                isOpen={isMapBroadcastModalOpen}
                onClose={() => setIsMapBroadcastModalOpen(false)}
            />
        </div>
    );
};