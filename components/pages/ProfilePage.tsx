import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Page, UserRole } from '../../types';

interface ProfilePageProps {
    setPage: (page: Page) => void;
}

const getRoleBadgeColor = (role: UserRole): string => {
    switch (role) {
        case UserRole.ADMIN:
        case UserRole.GOVERNMENT_OFFICIAL:
            return 'bg-red-100 text-red-800';
        case UserRole.NGO:
            return 'bg-green-100 text-green-800';
        case UserRole.JOURNALIST:
            return 'bg-yellow-100 text-yellow-800';
        case UserRole.CSR:
        case UserRole.HOUSING_SOCIETY:
        case UserRole.COMMUNITY_LEADER:
            return 'bg-teal-100 text-teal-800';
        case UserRole.CITIZEN:
        default:
            return 'bg-blue-100 text-blue-800';
    }
};

export const ProfilePage: React.FC<ProfilePageProps> = ({ setPage }) => {
    const authContext = useContext(AuthContext);
    const { user } = authContext || {};

    if (!user) {
        return (
            <div className="bg-gray-100 flex-grow flex flex-col items-center justify-center text-center p-4">
                 <div className="bg-white p-10 rounded-lg shadow-md">
                    <svg className="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
                    </svg>
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">Access Denied</h2>
                    <p className="mt-2 text-gray-600">You must be logged in to view your profile page.</p>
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

    return (
        <div className="bg-gray-100 min-h-screen py-12 sm:py-16">
            <div className="container mx-auto px-4">
                <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="p-8">
                        <div className="text-center">
                            <img
                                className="w-24 h-24 rounded-full mx-auto ring-4 ring-brand-light"
                                src={user.avatarUrl}
                                alt={`${user.name}'s avatar`}
                            />
                            <h1 className="text-2xl font-bold text-brand-dark mt-4">{user.name}</h1>
                            <p className="text-gray-500">{user.email}</p>
                            <div className="mt-4">
                                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getRoleBadgeColor(user.role)}`}>
                                    {user.role}
                                </span>
                            </div>
                        </div>
                        <div className="mt-8 border-t border-gray-200 pt-6">
                            <h2 className="text-lg font-semibold text-gray-700">User Details</h2>
                            <dl className="mt-4 space-y-2">
                                <div className="flex justify-between">
                                    <dt className="text-sm text-gray-500">User ID</dt>
                                    <dd className="text-sm font-medium text-gray-800">{user.id}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-sm text-gray-500">Account Status</dt>
                                    <dd className="text-sm font-medium text-green-600">Active</dd>
                                </div>
                                {user.role === UserRole.GOVERNMENT_OFFICIAL && (
                                    <>
                                        {user.governmentLevel && <div className="flex justify-between">
                                            <dt className="text-sm text-gray-500">Level</dt>
                                            <dd className="text-sm font-medium text-gray-800">{user.governmentLevel}</dd>
                                        </div>}
                                        {user.department && <div className="flex justify-between">
                                            <dt className="text-sm text-gray-500">Department</dt>
                                            <dd className="text-sm font-medium text-gray-800">{user.department}</dd>
                                        </div>}
                                        {user.zone && <div className="flex justify-between">
                                            <dt className="text-sm text-gray-500">Zone</dt>
                                            <dd className="text-sm font-medium text-gray-800">{user.zone}</dd>
                                        </div>}
                                        {user.isGovAdmin && <div className="flex justify-between">
                                            <dt className="text-sm text-gray-500">Role</dt>
                                            <dd className="text-sm font-medium text-red-600">Administrator</dd>
                                        </div>}
                                    </>
                                )}
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};