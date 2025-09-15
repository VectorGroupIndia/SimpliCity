import React, { useContext } from 'react';
import { OfflineContext } from '../../context/OfflineContext';

export const OfflineIndicator: React.FC = () => {
    const context = useContext(OfflineContext);

    if (!context) return null;

    // FIX: Property 'syncDrafts' does not exist on type 'OfflineContextType'. Changed to 'syncAllDrafts'.
    const { isOnline, pendingDrafts, syncAllDrafts } = context;

    if (isOnline && pendingDrafts.length === 0) {
        return null; // Don't show anything if online and no drafts
    }

    const message = !isOnline
        ? "You are currently offline. Any new submissions will be saved as drafts."
        : `You have ${pendingDrafts.length} pending draft(s).`;

    return (
        <div className={`w-full p-3 text-center text-white ${!isOnline ? 'bg-gray-600' : 'bg-brand-secondary'}`}>
            <div className="container mx-auto flex justify-center items-center gap-4">
                <p className="text-sm font-medium">{message}</p>
                {isOnline && pendingDrafts.length > 0 && (
                    <button
                        onClick={syncAllDrafts}
                        className="px-4 py-1 text-sm font-semibold bg-brand-accent text-brand-dark rounded-md hover:bg-yellow-400"
                    >
                        Sync Now
                    </button>
                )}
            </div>
        </div>
    );
};