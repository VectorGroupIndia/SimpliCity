import React from 'react';
import { Submission, SubmissionStatus, Priority } from '../../types';
import { ThumbsUpIcon, ChatBubbleIcon, LocationMarkerIcon, FlagIcon } from '../ui/Icons';

interface SubmissionCardProps {
    submission: Submission;
}

const getStatusColor = (status: SubmissionStatus): string => {
    switch (status) {
        case SubmissionStatus.SUBMITTED:
            return 'bg-blue-100 text-blue-800';
        case SubmissionStatus.IN_REVIEW:
            return 'bg-yellow-100 text-yellow-800';
        case SubmissionStatus.IN_PROGRESS:
            return 'bg-indigo-100 text-indigo-800';
        case SubmissionStatus.RESOLVED:
            return 'bg-green-100 text-green-800';
        case SubmissionStatus.CLOSED:
            return 'bg-gray-100 text-gray-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

const getPriorityPill = (priority?: Priority): { class: string; text: string } | null => {
    if (!priority) return null;
    switch (priority) {
        case Priority.CRITICAL: return { class: 'bg-red-100 text-red-800', text: 'Critical' };
        case Priority.HIGH: return { class: 'bg-orange-100 text-orange-800', text: 'High' };
        case Priority.MEDIUM: return { class: 'bg-yellow-100 text-yellow-800', text: 'Medium' };
        case Priority.LOW: return { class: 'bg-green-100 text-green-800', text: 'Low' };
        default: return null;
    }
}

export const SubmissionCard: React.FC<SubmissionCardProps> = ({ submission }) => {
    const timeAgo = (dateStr: string) => {
        const date = new Date(dateStr);
        const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        return Math.floor(seconds) + " seconds ago";
    };
    
    const priorityPill = getPriorityPill(submission.priority);

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
            {submission.imageUrl && (
                <img src={submission.imageUrl} alt={submission.title} className="w-full h-48 object-cover" />
            )}
            <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-semibold text-brand-secondary uppercase">{submission.category}</span>
                        {priorityPill && (
                             <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${priorityPill.class}`}>
                                {priorityPill.text}
                            </span>
                        )}
                        {submission.submissionType === 'Campaign' && (
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-800">
                                CAMPAIGN
                            </span>
                        )}
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(submission.status)}`}>
                        {submission.status}
                    </span>
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-2 flex-grow">{submission.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{submission.description.substring(0, 100)}...</p>
                
                <div className="flex items-center text-sm text-gray-500 mt-auto">
                    <LocationMarkerIcon className="h-4 w-4 mr-1"/>
                    <span>{submission.location}</span>
                </div>

                <div className="border-t border-gray-200 mt-4 pt-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <img src={submission.author.avatarUrl} alt={submission.author.name} className="h-8 w-8 rounded-full" />
                            <div>
                                <p className="text-sm font-semibold text-gray-800">{submission.author.name}</p>
                                <p className="text-xs text-gray-500">{timeAgo(submission.createdAt)}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4 text-gray-500">
                            <div className="flex items-center">
                                <ThumbsUpIcon className="h-5 w-5 mr-1" />
                                <span className="text-sm font-medium">{submission.upvotes}</span>
                            </div>
                            <div className="flex items-center">
                                <ChatBubbleIcon className="h-5 w-5 mr-1" />
                                <span className="text-sm font-medium">{submission.commentsCount}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};