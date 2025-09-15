import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Page, UserRole, SubmissionStatus, Submission, Priority, BroadcastMessage, MessageType, DeliveryChannel, TargetDevice, EscalationLevel } from '../../types';
import { MOCK_SUBMISSIONS, MOCK_BROADCASTS, LOCALITY_DATA, ESCALATION_MATRIX } from '../../constants';
import { Modal } from '../ui/Modal';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import {
    PencilIcon,
    BellIcon,
    LockClosedIcon,
    UserCircleIcon,
    UsersIcon,
    EyeOffIcon,
    DocumentTextIcon,
    CheckCircleIcon,
    LocationMarkerIcon,
    ThumbsUpIcon,
    ChatBubbleIcon,
    FlagIcon,
    CalendarIcon,
    SpeakerphoneIcon,
    RssIcon,
    SmsIcon,
    WhatsappIcon,
    PhoneIcon,
    DeviceMobileIcon,
    DeviceLaptopIcon,
    DeviceTvIcon,
    GlobeAltIcon,
    PhoneArrowUpRightIcon,
    LeafIcon,
    ShieldExclamationIcon,
    SchoolIcon,
    HospitalIcon,
    TrendingUpIcon,
    MailIcon
} from '../ui/Icons';

interface CitizenDashboardPageProps {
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

const getStatusColor = (status: SubmissionStatus): string => {
    switch (status) {
        case SubmissionStatus.SUBMITTED: return 'bg-blue-100 text-blue-800';
        case SubmissionStatus.IN_REVIEW: return 'bg-yellow-100 text-yellow-800';
        case SubmissionStatus.IN_PROGRESS: return 'bg-indigo-100 text-indigo-800';
        case SubmissionStatus.RESOLVED: return 'bg-green-100 text-green-800';
        case SubmissionStatus.CLOSED: return 'bg-gray-100 text-gray-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const getPriorityColor = (priority?: Priority): string => {
    if (!priority) return 'text-gray-500';
    switch (priority) {
        case Priority.CRITICAL: return 'text-red-600';
        case Priority.HIGH: return 'text-orange-500';
        case Priority.MEDIUM: return 'text-yellow-500';
        case Priority.LOW: return 'text-green-500';
        default: return 'text-gray-500';
    }
};

const getBroadcastStyle = (type: MessageType) => {
    switch (type) {
        case MessageType.EMERGENCY: return { iconColor: 'text-red-500', bgColor: 'bg-red-50', borderColor: 'border-red-500' };
        case MessageType.ALERT: return { iconColor: 'text-yellow-500', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-500' };
        case MessageType.GENERAL: default: return { iconColor: 'text-blue-500', bgColor: 'bg-blue-50', borderColor: 'border-blue-500' };
    }
};

const ChannelIcon: React.FC<{ channel: DeliveryChannel }> = ({ channel }) => {
    const icons: Record<DeliveryChannel, React.ReactNode> = {
        [DeliveryChannel.RSS]: <RssIcon className="h-4 w-4" />,
        [DeliveryChannel.PUSH]: <BellIcon className="h-4 w-4" />,
        [DeliveryChannel.SMS]: <SmsIcon className="h-4 w-4" />,
        [DeliveryChannel.WHATSAPP]: <WhatsappIcon className="h-4 w-4" />,
        [DeliveryChannel.IVR]: <PhoneIcon className="h-4 w-4" />,
    };
    return <span title={channel}>{icons[channel]}</span>;
};

const DeviceIcon: React.FC<{ device: TargetDevice }> = ({ device }) => {
    const icons: Record<TargetDevice, React.ReactNode> = {
        [TargetDevice.MOBILE]: <DeviceMobileIcon className="h-4 w-4" />,
        [TargetDevice.LAPTOP]: <DeviceLaptopIcon className="h-4 w-4" />,
        [TargetDevice.PUBLIC_BOARD]: <DeviceTvIcon className="h-4 w-4" />,
    };
    return <span title={device}>{icons[device]}</span>;
};


const EscalationPath: React.FC<{ department: string }> = ({ department }) => {
    const path = ESCALATION_MATRIX[department];
    if (!path) {
        return null;
    }

    return (
        <div>
            <h4 className="flex items-center text-lg font-semibold text-brand-dark mb-4">
                <TrendingUpIcon className="h-6 w-6 mr-3 text-brand-secondary"/>
                Escalation Path
            </h4>
            <div className="space-y-4">
                {path.map((level, index) => (
                    <div key={level.level} className={`p-4 rounded-lg border-l-4 ${index === 0 ? 'bg-blue-50 border-brand-primary' : 'bg-gray-50 border-gray-300'}`}>
                        <div className="flex justify-between items-center">
                            <p className="font-bold text-gray-800">{`Level ${level.level}: ${level.title}`}</p>
                            {index === 0 && <span className="text-xs font-bold text-brand-primary">PRIMARY CONTACT</span>}
                        </div>
                        <p className="text-sm font-medium text-gray-600">{level.contactPerson}</p>
                        <div className="mt-2 text-xs space-y-1 text-gray-500">
                             <p className="flex items-center"><MailIcon className="h-4 w-4 mr-2"/>{level.contactDetails}</p>
                             <p className="flex items-center"><CalendarIcon className="h-4 w-4 mr-2"/>SLA: {level.resolutionTimeframe}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const SubmissionDetailModal: React.FC<{ submission: Submission }> = ({ submission }) => (
    <div className="space-y-6">
        <div>
            {submission.imageUrl && (
                <img src={submission.imageUrl} alt={submission.title} className="w-full h-48 object-cover rounded-lg mb-4" />
            )}
            <div className="flex justify-between items-start flex-wrap gap-2">
                <h3 className="text-xl font-bold text-brand-dark pr-4">{submission.title}</h3>
                <div className="flex items-center gap-2 flex-shrink-0">
                    {submission.submissionType === 'Campaign' && (<span className="text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-800">CAMPAIGN</span>)}
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(submission.status)}`}>{submission.status}</span>
                </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Category: <span className="font-semibold text-gray-700">{submission.category}</span></p>
            <p className="text-gray-600 mt-4">{submission.description}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm border-t border-b py-4">
            <div className="flex items-center"><FlagIcon className={`h-5 w-5 mr-2 ${getPriorityColor(submission.priority)}`} /><div><p className="text-gray-500">Priority</p><p className={`font-bold ${getPriorityColor(submission.priority)}`}>{submission.priority || 'Not Set'}</p></div></div>
            <div className="flex items-center"><CalendarIcon className="h-5 w-5 mr-2 text-gray-500" /><div><p className="text-gray-500">Est. Resolution</p><p className="font-medium text-gray-800">{submission.estimatedResolutionDate ? new Date(submission.estimatedResolutionDate).toLocaleDateString() : 'Pending'}</p></div></div>
            <div className="flex items-center"><UserCircleIcon className="h-5 w-5 mr-2 text-gray-500" /><div><p className="text-gray-500">Assigned Dept.</p><p className="font-medium text-gray-800">{submission.assignedDepartment || 'Unassigned'}</p></div></div>
        </div>
        {submission.statusHistory && submission.statusHistory.length > 0 && (
            <div>
                <h4 className="text-lg font-semibold text-brand-dark mb-3">Resolution Journey</h4>
                <div className="flow-root">
                    <ul role="list" className="-mb-8">
                        {submission.statusHistory.map((item, itemIdx) => (
                            <li key={item.date}><div className="relative pb-8">{itemIdx !== submission.statusHistory.length - 1 ? (<span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />) : null}<div className="relative flex space-x-3"><div><span className="h-8 w-8 rounded-full bg-brand-light flex items-center justify-center ring-8 ring-white"><CheckCircleIcon className="h-5 w-5 text-brand-primary" aria-hidden="true" /></span></div><div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5"><div><p className="text-md font-semibold text-brand-dark">{item.status}</p><p className="text-sm text-gray-500">by <span className="font-medium">{item.updatedBy}</span></p>{item.notes && (<div className="mt-2 text-sm text-gray-700 bg-gray-50 p-3 rounded-md border border-gray-200">{item.notes}</div>)}</div><div className="whitespace-nowrap text-right text-xs text-gray-500"><time dateTime={item.date}>{new Date(item.date).toLocaleString()}</time></div></div></div></div></li>
                        ))}
                    </ul>
                </div>
            </div>
        )}
        {submission.officialComments && submission.officialComments.length > 0 && (
            <div>
                <h4 className="text-lg font-semibold text-brand-dark mb-3">Official Updates</h4>
                <div className="space-y-4">
                    {submission.officialComments.map((comment, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden"><div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between flex-wrap gap-2"><div className="flex items-center"><UserCircleIcon className="h-8 w-8 text-brand-secondary mr-3" /><div><p className="font-semibold text-sm text-brand-dark">{comment.author.name}</p><p className="text-xs text-gray-600">{comment.author.department} Department</p></div></div><p className="text-xs text-gray-500"><time dateTime={comment.date}>{new Date(comment.date).toLocaleString()}</time></p></div><div className="p-4 text-sm text-gray-800"><p>{comment.comment}</p></div></div>
                    ))}
                </div>
            </div>
        )}
        {submission.assignedDepartment && <EscalationPath department={submission.assignedDepartment} />}
        <div className="border-t pt-4 flex flex-wrap items-center text-sm gap-x-4 gap-y-2 text-gray-500">
            <div className="flex items-center"><LocationMarkerIcon className="h-4 w-4 mr-1.5 text-gray-400"/><span>{submission.location}</span></div>
            <div className="flex items-center"><ThumbsUpIcon className="h-4 w-4 mr-1.5 text-gray-400" /><span>{submission.upvotes} Upvotes</span></div>
            <div className="flex items-center"><ChatBubbleIcon className="h-4 w-4 mr-1.5 text-gray-400" /><span>{submission.commentsCount} Comments</span></div>
            <div className="flex items-center"><CalendarIcon className="h-4 w-4 mr-1.5 text-gray-400" /><span>Submitted: {new Date(submission.createdAt).toLocaleString()}</span></div>
        </div>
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

const NeighborhoodProfileCard: React.FC<{ profile: any }> = ({ profile }) => {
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
      { icon: <UsersIcon className="h-7 w-7"/>, label: "Population", value: profile.profile.population },
      { icon: <ShieldExclamationIcon className="h-7 w-7"/>, label: "Crime Rate", value: profile.profile.crimeRate, color: getCrimeRateColor(profile.profile.crimeRate) },
      { icon: <GlobeAltIcon className="h-7 w-7"/>, label: "Connectivity", value: profile.profile.connectivity },
      { icon: <LeafIcon className="h-7 w-7"/>, label: "Gardens / Parks", value: `${profile.profile.amenities.gardens} sites` },
      { icon: <SchoolIcon className="h-7 w-7"/>, label: "Schools", value: `${profile.profile.amenities.schools} institutions` },
      { icon: <HospitalIcon className="h-7 w-7"/>, label: "Hospitals", value: `${profile.profile.amenities.hospitals} facilities` },
    ];
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-brand-dark mb-6">Your Neighborhood: {profile.name}</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                 {amenityStats.map(stat => (
                    <StatItem key={stat.label} icon={stat.icon} label={stat.label} value={stat.value} valueColor={stat.color} />
                ))}
            </div>

            <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-800 mb-2 text-center">Employment Sectors</h4>
                <div style={{ width: '100%', height: 200 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Tooltip formatter={(value, name) => [`${value}%`, name]} />
                            <Pie data={profile.profile.employmentSectors} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8">
                                {profile.profile.employmentSectors.map((entry: any, index: number) => (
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


const LocalServicesCard: React.FC<{ services: any[], zoneName: string }> = ({ services, zoneName }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-brand-dark mb-4">Key Services in {zoneName}</h3>
        <ul className="space-y-4">
            {services.map(service => (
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


export const CitizenDashboardPage: React.FC<CitizenDashboardPageProps> = ({ setPage }) => {
    const authContext = useContext(AuthContext);
    const { user } = authContext || {};
    const [announcements, setAnnouncements] = useState<BroadcastMessage[]>([]);
    const [readAnnouncements, setReadAnnouncements] = useState<string[]>([]);
    const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
    const [submissionUpdates, setSubmissionUpdates] = useState(true);
    const [monthlyNewsletter, setMonthlyNewsletter] = useState(false);
    const [anonymizeSubmissions, setAnonymizeSubmissions] = useState(false);
    
    useEffect(() => {
        try {const storedReadIds = localStorage.getItem('read_announcements'); if (storedReadIds) {setReadAnnouncements(JSON.parse(storedReadIds));}} catch (error) {console.error("Failed to load read announcements from localStorage", error);}
    }, []);
    
    useEffect(() => {
        if (user) {
            const relevantAnnouncements = MOCK_BROADCASTS.filter(b => b.targetRoles.includes(user.role) && (b.targetZone === 'All' || b.targetZone === user.zone));
            setAnnouncements(relevantAnnouncements);
        }
    }, [user]);

    const handleMarkAsRead = (announcementId: string) => {
        if (!readAnnouncements.includes(announcementId)) {
            const newReadIds = [...readAnnouncements, announcementId];
            setReadAnnouncements(newReadIds);
            localStorage.setItem('read_announcements', JSON.stringify(newReadIds));
        }
    };

    if (!user || user.role !== UserRole.CITIZEN) {
        return (
            <div className="bg-gray-100 flex-grow flex flex-col items-center justify-center text-center p-4">
                 <div className="bg-white p-10 rounded-lg shadow-md">
                    <UserCircleIcon className="mx-auto h-12 w-12 text-red-400" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">Access Denied</h2>
                    <p className="mt-2 text-gray-600">You must be logged in as a citizen to view this dashboard.</p>
                    <button onClick={() => setPage('home')} className="mt-6 px-6 py-2 text-sm font-semibold text-white bg-brand-primary rounded-md hover:bg-brand-dark transition-colors">Return to Home</button>
                 </div>
            </div>
        );
    }
    
    const userSubmissions = MOCK_SUBMISSIONS.filter(s => s.author.id === user.id);
    const resolvedCount = userSubmissions.filter(s => s.status === SubmissionStatus.RESOLVED).length;
    
    const userZone = user?.zone;
    // Find the specific locality data that matches the user's assigned zone.
    // This bridges the user's profile with the new granular locality data.
    const neighborhoodProfile = userZone ? LOCALITY_DATA.find(l => l.zone === userZone) : null;
    const localServices = neighborhoodProfile ? neighborhoodProfile.services : [];

    const handleSaveSettings = () => alert('Your settings have been saved! (Simulation)');

    const crumbs = [{ label: 'Home', page: 'home' as Page }, { label: 'Citizen Dashboard', page: null }];

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Breadcrumbs crumbs={crumbs} setPage={setPage} />
                <h1 className="text-3xl font-bold text-brand-dark mt-4 mb-8">Citizen Dashboard</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Column */}
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                           <h3 className="text-xl font-semibold text-brand-dark mb-4">Civic Alerts for Your Zone</h3>
                           <div className="space-y-4">
                                {announcements.map(announcement => {
                                    const isRead = readAnnouncements.includes(announcement.id);
                                    let style = getBroadcastStyle(announcement.type);
                                    if (isRead) { style = { iconColor: 'text-gray-400', bgColor: 'bg-gray-50', borderColor: 'border-gray-300' }; }
                                    return (<div key={announcement.id} className={`${style.bgColor} border-l-4 ${style.borderColor} p-4 rounded-r-lg shadow-sm`}><div className="flex"><div className="flex-shrink-0"><SpeakerphoneIcon className={`h-5 w-5 ${style.iconColor}`} /></div><div className="ml-3 flex-grow"><p className={`text-sm font-bold ${isRead ? 'text-gray-600' : 'text-gray-800'}`}>{announcement.title}</p><p className={`mt-1 text-sm ${isRead ? 'text-gray-600' : 'text-gray-700'}`}>{announcement.content}</p><p className="mt-2 text-xs text-gray-500">From: {announcement.sender.name}, {announcement.sender.department}</p></div></div><div className="border-t mt-3 pt-2 flex flex-wrap justify-between items-center gap-2 text-gray-500"><div className="flex items-center space-x-3"><div className="flex items-center space-x-2" title="Channels">{(announcement.deliveryChannels || []).map(channel => <ChannelIcon key={channel} channel={channel} />)}</div>{(announcement.deliveryChannels?.length > 0 && announcement.targetDevices?.length > 0) && <div className="h-4 w-px bg-gray-300"></div>}<div className="flex items-center space-x-2" title="Devices">{(announcement.targetDevices || []).map(device => <DeviceIcon key={device} device={device} />)}</div></div>{isRead ? (<span className="text-xs font-semibold text-green-600 flex items-center flex-shrink-0"><CheckCircleIcon className="h-4 w-4 mr-1" />Read</span>) : (<button onClick={(e) => { e.stopPropagation(); handleMarkAsRead(announcement.id); }} className="text-xs font-semibold text-brand-secondary hover:text-brand-dark flex-shrink-0" aria-label={`Mark announcement titled "${announcement.title}" as read`}>Mark as Read</button>)}</div></div>)
                                })}
                           </div>
                        </div>
                        {neighborhoodProfile && <NeighborhoodProfileCard profile={neighborhoodProfile} />}
                        <div>
                            <h3 className="text-xl font-semibold text-brand-dark mb-4">My Recent Submissions</h3>
                            <div className="bg-white rounded-lg shadow-md overflow-hidden">{userSubmissions.length > 0 ? (<ul className="divide-y divide-gray-200">{userSubmissions.map(submission => (<li key={submission.id} onClick={() => setSelectedSubmission(submission)} className="p-4 hover:bg-gray-50 cursor-pointer transition-colors" role="button" tabIndex={0} onKeyPress={(e) => e.key === 'Enter' && setSelectedSubmission(submission)} aria-label={`View details for submission titled ${submission.title}`}><div className="flex flex-col sm:flex-row sm:items-center sm:justify-between"><div><p className="font-semibold text-brand-dark">{submission.title}</p><p className="text-sm text-gray-500 mt-1">Submitted on: {new Date(submission.createdAt).toLocaleDateString()}</p></div><div className="mt-2 sm:mt-0"><span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusColor(submission.status)}`}>{submission.status}</span></div></div></li>))}</ul>) : (<div className="p-6 text-center text-gray-500"><p>You have not made any submissions yet.</p></div>)}</div>
                        </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white p-6 rounded-lg shadow-md"><div className="text-center"><img src={user.avatarUrl} alt="User Avatar" className="w-24 h-24 rounded-full mx-auto ring-4 ring-brand-light" /><h2 className="text-xl font-bold text-brand-dark mt-4">{user.name}</h2><p className="text-gray-500">{user.email}</p></div><div className="mt-6 border-t pt-4 text-sm text-gray-600 space-y-3"><div className="flex items-center justify-between"><span className="flex items-center"><DocumentTextIcon className="h-5 w-5 mr-2 text-gray-400"/> Total Submissions</span><span className="font-bold text-brand-dark">{userSubmissions.length}</span></div><div className="flex items-center justify-between"><span className="flex items-center"><CheckCircleIcon className="h-5 w-5 mr-2 text-gray-400"/> Issues Resolved</span><span className="font-bold text-brand-dark">{resolvedCount}</span></div><button className="w-full mt-2 flex items-center justify-center px-4 py-2 text-sm font-semibold text-brand-primary bg-brand-light rounded-md hover:bg-blue-200"><PencilIcon className="h-4 w-4 mr-2" />Edit Profile</button></div></div>
                        {localServices.length > 0 && neighborhoodProfile && <LocalServicesCard services={localServices} zoneName={neighborhoodProfile.name} />}
                        <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="flex items-center text-xl font-semibold text-brand-dark mb-2"><BellIcon className="h-6 w-6 mr-3 text-brand-secondary"/>Notification Settings</h3><div className="divide-y divide-gray-200"><SettingsToggle label="Submission Status Updates" description="Email me when my submission status changes." enabled={submissionUpdates} onToggle={() => setSubmissionUpdates(!submissionUpdates)} /><SettingsToggle label="Monthly Community Newsletter" description="Receive updates about community initiatives." enabled={monthlyNewsletter} onToggle={() => setMonthlyNewsletter(!monthlyNewsletter)} /></div></div>
                        <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="flex items-center text-xl font-semibold text-brand-dark mb-2"><EyeOffIcon className="h-6 w-6 mr-3 text-brand-secondary"/>Privacy Settings</h3><div className="divide-y divide-gray-200"><SettingsToggle label="Anonymize My Future Submissions" description="Your name will not be publicly visible on new posts." enabled={anonymizeSubmissions} onToggle={() => setAnonymizeSubmissions(!anonymizeSubmissions)} /></div></div>
                        <div className="flex justify-end"><button onClick={handleSaveSettings} className="px-6 py-3 bg-brand-primary text-white font-semibold rounded-md hover:bg-brand-dark transition-colors">Save Settings</button></div>
                    </div>
                </div>
            </div>

            {selectedSubmission && (
                <Modal isOpen={!!selectedSubmission} onClose={() => setSelectedSubmission(null)} title="Submission Details" size="xl">
                    <SubmissionDetailModal submission={selectedSubmission} />
                </Modal>
            )}
        </div>
    );
};