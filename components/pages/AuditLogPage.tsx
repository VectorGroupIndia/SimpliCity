import React, { useContext, useState, useMemo } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Page, UserRole, AuditLogEntry } from '../../types';
import { MOCK_AUDIT_LOGS } from '../../constants';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { ShieldCheckIcon, UserGroupIcon, CogIcon, TrashIcon, SpeakerphoneIcon, ClipboardListIcon } from '../ui/Icons';

interface AuditLogPageProps {
    setPage: (page: Page) => void;
}

const ACTION_TYPES: AuditLogEntry['action'][] = ['User Role Updated', 'Platform Setting Changed', 'Submission Deleted', 'Broadcast Sent'];

const ActionIcon: React.FC<{ action: AuditLogEntry['action'], className?: string }> = ({ action, className = 'h-5 w-5' }) => {
    switch (action) {
        case 'User Role Updated': return <UserGroupIcon className={className} />;
        case 'Platform Setting Changed': return <CogIcon className={className} />;
        case 'Submission Deleted': return <TrashIcon className={className} />;
        case 'Broadcast Sent': return <SpeakerphoneIcon className={className} />;
        default: return <ClipboardListIcon className={className} />;
    }
};

export const AuditLogPage: React.FC<AuditLogPageProps> = ({ setPage }) => {
    const authContext = useContext(AuthContext);
    const { user } = authContext || {};
    
    const [filterAction, setFilterAction] = useState<string>('All');
    const [searchTerm, setSearchTerm] = useState<string>('');

    const filteredLogs = useMemo(() => {
        return MOCK_AUDIT_LOGS
            .filter(log => filterAction === 'All' || log.action === filterAction)
            .filter(log => 
                log.details.toLowerCase().includes(searchTerm.toLowerCase()) || 
                log.adminName.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }, [filterAction, searchTerm]);

    if (!user || user.role !== UserRole.ADMIN) {
        return (
            <div className="bg-gray-100 flex-grow flex flex-col items-center justify-center text-center p-4">
                 <div className="bg-white p-10 rounded-lg shadow-md">
                    <ShieldCheckIcon className="mx-auto h-12 w-12 text-red-400" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">Access Denied</h2>
                    <p className="mt-2 text-gray-600">You do not have permission to view the audit log.</p>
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
    
    const crumbs = [
        { label: 'Home', page: 'home' as Page },
        { label: 'Admin Panel', page: 'admin-dashboard' as Page },
        { label: 'Audit Log', page: null },
    ];
    
    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Breadcrumbs crumbs={crumbs} setPage={setPage} />

                <div className="my-8">
                    <h1 className="text-3xl font-bold text-brand-dark">System Audit Log</h1>
                    <p className="mt-2 text-gray-600">A chronological record of significant administrative actions on the platform.</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <div className="flex-1">
                            <label htmlFor="filter-action" className="block text-sm font-medium text-gray-700">Filter by Action</label>
                            <select 
                                id="filter-action" 
                                value={filterAction} 
                                onChange={(e) => setFilterAction(e.target.value)}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm rounded-md"
                            >
                                <option>All</option>
                                {ACTION_TYPES.map(type => <option key={type}>{type}</option>)}
                            </select>
                        </div>
                        <div className="flex-1">
                             <label htmlFor="search-term" className="block text-sm font-medium text-gray-700">Search Logs</label>
                            <input 
                                type="text"
                                id="search-term"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search by details or admin name..."
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"
                            />
                        </div>
                    </div>

                    {/* Log Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Admin</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredLogs.length > 0 ? filteredLogs.map(log => (
                                    <tr key={log.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <ActionIcon action={log.action} className="h-5 w-5 text-gray-500 mr-3" />
                                                <span className="text-sm font-medium text-gray-900">{log.action}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-pre-wrap text-sm text-gray-600">{log.details}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.adminName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(log.timestamp).toLocaleString()}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={4} className="text-center py-10 text-gray-500">
                                            No audit logs found matching your criteria.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};