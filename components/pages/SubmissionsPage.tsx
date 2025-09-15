
import React, { useState, useEffect, useContext } from 'react';
import { SubmissionCard } from '../dashboard/SubmissionCard';
import { OfflineContext, DraftSubmission } from '../../context/OfflineContext';
import { MOCK_SUBMISSIONS, PREDEFINED_USERS } from '../../constants';
import { Submission, UserRole, SubmissionStatus } from '../../types';
import { AuthContext } from '../../context/AuthContext';

interface DraftCardProps {
    draft: DraftSubmission;
    isOnline: boolean;
    onEdit: (draft: DraftSubmission) => void;
    onSync: (draft: DraftSubmission) => void;
    onDelete: (draftId: string) => void;
}

const DraftCard: React.FC<DraftCardProps> = ({ draft, isOnline, onEdit, onSync, onDelete }) => (
    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 flex flex-col justify-between">
        <div>
            <span className="text-xs font-semibold text-yellow-800 uppercase">{draft.category}</span>
            <h4 className="font-bold text-yellow-900 mt-1">{draft.title}</h4>
            <p className="text-sm text-yellow-700 mt-1 break-words">{draft.description}</p>
            <p className="text-xs text-yellow-600 mt-2">Saved at: {new Date(draft.createdAt).toLocaleString()}</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 mt-4">
            <button
                onClick={() => onDelete(draft.id)}
                className="px-3 py-1 text-xs font-semibold text-red-700 bg-red-100 rounded-md hover:bg-red-200"
            >
                Delete
            </button>
            <button
                onClick={() => onEdit(draft)}
                disabled={!isOnline}
                className="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label={!isOnline ? 'You must be online to edit drafts' : 'Edit draft'}
            >
                Edit
            </button>
            <button
                onClick={() => onSync(draft)}
                disabled={!isOnline}
                className="px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-md hover:bg-green-200 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label={!isOnline ? 'You must be online to sync drafts' : 'Sync draft'}
            >
                Sync
            </button>
        </div>
    </div>
);


export const SubmissionsPage: React.FC = () => {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Public Works');
    const [submissionType, setSubmissionType] = useState<'Issue' | 'Campaign'>('Issue');
    const [editingDraft, setEditingDraft] = useState<DraftSubmission | null>(null);

    const offlineContext = useContext(OfflineContext);
    const authContext = useContext(AuthContext);

    const { user } = authContext || {};
    const { isOnline, saveOrUpdateDraft, deleteDraft, pendingDrafts, syncAllDrafts } = offlineContext || { isOnline: true, saveOrUpdateDraft: () => {}, deleteDraft: () => {}, pendingDrafts: [], syncAllDrafts: () => ({ syncedCount: 0 }) };

    const canProposeCampaign = user && [UserRole.NGO, UserRole.CSR, UserRole.HOUSING_SOCIETY, UserRole.COMMUNITY_LEADER].includes(user.role);

    useEffect(() => {
        // 1. Try to load from cache first for instant offline access
        try {
            const cachedSubmissions = localStorage.getItem('cached_submissions');
            if (cachedSubmissions) {
                setSubmissions(JSON.parse(cachedSubmissions));
            }
        } catch (error) {
            console.error("Failed to load cached submissions", error);
        }

        // 2. If online, fetch "latest" data and update cache
        if (navigator.onLine) { // Use navigator.onLine for initial check
            setSubmissions(MOCK_SUBMISSIONS);
            localStorage.setItem('cached_submissions', JSON.stringify(MOCK_SUBMISSIONS));
        }
    }, []);

    const clearForm = () => {
        setTitle('');
        setDescription('');
        setCategory('Public Works');
        setSubmissionType('Issue');
        setEditingDraft(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description || !category) {
            alert("Please fill out all fields.");
            return;
        }
        
        const author = user || PREDEFINED_USERS.find(u => u.role === UserRole.CITIZEN) || PREDEFINED_USERS[0];

        if (editingDraft) {
            if (!isOnline) {
                alert("You must be online to update a draft.");
                return;
            }
            saveOrUpdateDraft({ id: editingDraft.id, title, description, category });
            alert('Draft updated successfully!');
            clearForm();
        } else {
            if (isOnline) {
                const newSubmission: Submission = {
                    id: `s${new Date().getTime()}`,
                    title,
                    description,
                    category,
                    author,
                    status: SubmissionStatus.SUBMITTED,
                    upvotes: 0,
                    commentsCount: 0,
                    location: 'Bangalore, KA',
                    createdAt: new Date().toISOString(),
                    submissionType: canProposeCampaign ? submissionType : 'Issue',
                };
                setSubmissions(prev => [newSubmission, ...prev]);
                alert('Submission successful!');
            } else {
                saveOrUpdateDraft({ title, description, category });
                alert('You are offline. Submission saved as a new draft.');
            }
            clearForm();
        }
    };
    
    const handleEditDraft = (draft: DraftSubmission) => {
        if (!isOnline) {
            alert("Please connect to the internet to edit your draft.");
            return;
        }
        setEditingDraft(draft);
        setTitle(draft.title);
        setDescription(draft.description);
        setCategory(draft.category);
        document.getElementById('submission-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSyncDraft = (draft: DraftSubmission) => {
        if (!isOnline) {
            alert("You must be online to sync a draft.");
            return;
        }
        const author = user || PREDEFINED_USERS.find(u => u.role === UserRole.CITIZEN) || PREDEFINED_USERS[0];
        const newSubmission: Submission = {
            id: `s${new Date().getTime()}`,
            title: draft.title,
            description: draft.description,
            category: draft.category,
            author,
            status: SubmissionStatus.SUBMITTED,
            upvotes: 0,
            commentsCount: 0,
            location: 'Bangalore, KA',
            createdAt: new Date().toISOString(),
            submissionType: 'Issue',
        };
        setSubmissions(prev => [newSubmission, ...prev]);
        deleteDraft(draft.id);
        alert(`Draft "${draft.title}" has been successfully submitted.`);
    };

    const handleDeleteDraft = (draftId: string) => {
        if (window.confirm("Are you sure you want to delete this draft? This action cannot be undone.")) {
            deleteDraft(draftId);
        }
    };

    const handleSyncAll = () => {
        if (!isOnline || !pendingDrafts || pendingDrafts.length === 0) return;

        const author = user || PREDEFINED_USERS.find(u => u.role === UserRole.CITIZEN) || PREDEFINED_USERS[0];
        const newSubmissions: Submission[] = pendingDrafts.map(draft => ({
            id: `s_${new Date().getTime()}_${Math.random().toString(36).substring(7)}`,
            title: draft.title,
            description: draft.description,
            category: draft.category,
            author,
            status: SubmissionStatus.SUBMITTED,
            upvotes: 0,
            commentsCount: 0,
            location: 'Bangalore, KA',
            createdAt: new Date().toISOString(),
            submissionType: 'Issue',
        }));
        
        setSubmissions(prev => [...newSubmissions, ...prev]);
        syncAllDrafts(); // This will alert and clear drafts from context/storage
    };


    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-bold text-brand-dark text-center mb-12">Community Submissions</h1>
                
                {/* Create Submission Form */}
                <div id="submission-form" className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md mb-12">
                    <h2 className="text-2xl font-bold text-brand-dark mb-6">
                        {editingDraft ? 'Editing Draft' : canProposeCampaign ? 'Propose a Campaign or Report an Issue' : 'Report an Issue or Share an Idea'}
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                         <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary" />
                        </div>
                         <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea id="description" rows={4} value={description} onChange={e => setDescription(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"></textarea>
                        </div>
                         <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                            <select id="category" value={category} onChange={e => setCategory(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary">
                                <option>Public Works</option>
                                <option>Roads & Transport</option>
                                <option>Sanitation</option>
                                <option>Public Safety</option>
                                <option>Other</option>
                            </select>
                        </div>

                        {canProposeCampaign && !editingDraft && (
                            <div>
                                <label htmlFor="submissionType" className="block text-sm font-medium text-gray-700">Submission Type</label>
                                <select id="submissionType" value={submissionType} onChange={e => setSubmissionType(e.target.value as 'Issue' | 'Campaign')} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary">
                                    <option value="Issue">Community Issue</option>
                                    <option value="Campaign">NGO/Community Campaign</option>
                                </select>
                            </div>
                        )}
                        <div className="flex flex-col sm:flex-row sm:justify-end sm:space-x-2 space-y-2 sm:space-y-0 pt-2">
                             {editingDraft && (
                                <button type="button" onClick={clearForm} className="w-full sm:w-auto px-4 py-3 bg-gray-200 text-gray-700 font-semibold rounded-md hover:bg-gray-300 transition-colors">
                                    Cancel Edit
                                </button>
                             )}
                            <button type="submit" className="w-full sm:w-auto px-4 py-3 bg-brand-primary text-white font-semibold rounded-md hover:bg-brand-dark transition-colors">
                                {editingDraft ? 'Update Draft' : (isOnline ? 'Submit' : 'Save as Draft')}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Pending Drafts */}
                {pendingDrafts.length > 0 && (
                    <div className="mb-12">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                            <h2 className="text-2xl font-semibold text-brand-dark">Pending Drafts</h2>
                            {isOnline && pendingDrafts.length > 0 && (
                                <button 
                                    onClick={handleSyncAll}
                                    className="mt-2 sm:mt-0 px-4 py-2 text-sm font-semibold bg-brand-accent text-brand-dark rounded-md hover:bg-yellow-400 transition-colors"
                                >
                                    Sync All ({pendingDrafts.length})
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pendingDrafts.map(draft => <DraftCard key={draft.id} draft={draft} isOnline={isOnline} onEdit={handleEditDraft} onSync={handleSyncDraft} onDelete={handleDeleteDraft} />)}
                        </div>
                    </div>
                )}
                
                {/* Submissions Grid */}
                <div>
                    <h2 className="text-2xl font-semibold text-brand-dark mb-4">Latest Submissions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {submissions.map((submission) => (
                            <SubmissionCard key={submission.id} submission={submission} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};
