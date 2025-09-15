import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Submission } from '../types';

// For drafts, we only need a subset of the Submission fields.
export type DraftSubmission = Pick<Submission, 'title' | 'description' | 'category'> & {
    id: string;
    createdAt: string;
};

interface OfflineContextType {
    isOnline: boolean;
    pendingDrafts: DraftSubmission[];
    saveOrUpdateDraft: (draftData: { title: string; description: string; category: string; id?: string }) => void;
    deleteDraft: (draftId: string) => void;
    syncAllDrafts: () => { syncedCount: number };
}

export const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export const OfflineProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [pendingDrafts, setPendingDrafts] = useState<DraftSubmission[]>([]);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // Load pending drafts from localStorage on initial load
        try {
            const drafts = localStorage.getItem('pending_drafts');
            if (drafts) {
                setPendingDrafts(JSON.parse(drafts));
            }
        } catch (error) {
            console.error("Failed to load drafts from localStorage", error);
        }

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const saveOrUpdateDraft = useCallback((draftData: { title: string; description: string; category: string; id?: string }) => {
        setPendingDrafts(prevDrafts => {
            let updatedDrafts;
            const existingDraftIndex = draftData.id ? prevDrafts.findIndex(d => d.id === draftData.id) : -1;

            if (existingDraftIndex !== -1) {
                // Update existing draft
                updatedDrafts = [...prevDrafts];
                const existingDraft = updatedDrafts[existingDraftIndex];
                updatedDrafts[existingDraftIndex] = {
                    ...existingDraft,
                    title: draftData.title,
                    description: draftData.description,
                    category: draftData.category,
                };
            } else {
                // Create new draft
                const newDraft: DraftSubmission = {
                    title: draftData.title,
                    description: draftData.description,
                    category: draftData.category,
                    id: `draft_${new Date().getTime()}`,
                    createdAt: new Date().toISOString(),
                };
                updatedDrafts = [...prevDrafts, newDraft];
            }

            localStorage.setItem('pending_drafts', JSON.stringify(updatedDrafts));
            return updatedDrafts;
        });
    }, []);
    
    const deleteDraft = useCallback((draftId: string) => {
        setPendingDrafts(prevDrafts => {
            const updatedDrafts = prevDrafts.filter(draft => draft.id !== draftId);
            localStorage.setItem('pending_drafts', JSON.stringify(updatedDrafts));
            return updatedDrafts;
        });
    }, []);


    const syncAllDrafts = useCallback(() => {
        const syncedCount = pendingDrafts.length;
        if (syncedCount > 0) {
            // In a real app, this would send drafts to the server.
            // For this simulation, we'll just alert and clear them.
            alert(`Syncing ${syncedCount} draft(s)... Sync successful!`);
            setPendingDrafts([]);
            localStorage.removeItem('pending_drafts');
        }
        return { syncedCount };
    }, [pendingDrafts]);

    return (
        <OfflineContext.Provider value={{ isOnline, pendingDrafts, saveOrUpdateDraft, deleteDraft, syncAllDrafts }}>
            {children}
        </OfflineContext.Provider>
    );
};