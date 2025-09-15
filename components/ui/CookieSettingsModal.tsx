import React, { useState } from 'react';
import { Modal } from './Modal';

interface CookieSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Toggle: React.FC<{ label: string; enabled: boolean; onToggle: () => void; disabled?: boolean; }> = ({ label, enabled, onToggle, disabled }) => (
    <div className="flex items-center justify-between py-2">
        <span className={`text-sm ${disabled ? 'text-gray-400' : 'text-gray-700'}`}>{label}</span>
        <button
            onClick={onToggle}
            disabled={disabled}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                enabled ? 'bg-brand-primary' : 'bg-gray-200'
            } ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
        >
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
            }`} />
        </button>
    </div>
);


export const CookieSettingsModal: React.FC<CookieSettingsModalProps> = ({ isOpen, onClose }) => {
    // In a real app, this state would be tied to a cookie management service.
    const [analytics, setAnalytics] = useState(true);
    const [marketing, setMarketing] = useState(false);

    const handleSave = () => {
        // Save preferences to localStorage or a cookie
        localStorage.setItem('cookie_preferences', JSON.stringify({ analytics, marketing }));
        localStorage.setItem('cookie_consent', 'modified');
        onClose();
    };
    
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Cookie Preferences">
            <div className="space-y-4">
                <p className="text-sm text-gray-600">
                    Manage your cookie settings. Some cookies are essential for the site to function and cannot be disabled.
                </p>
                <div className="border rounded-md p-4 space-y-2">
                   <Toggle label="Essential Cookies" enabled={true} onToggle={() => {}} disabled={true} />
                   <Toggle label="Analytics Cookies" enabled={analytics} onToggle={() => setAnalytics(!analytics)} />
                   <Toggle label="Marketing Cookies" enabled={marketing} onToggle={() => setMarketing(!marketing)} />
                </div>
                <div className="flex justify-end pt-4">
                    <button 
                        onClick={handleSave}
                        className="w-full sm:w-auto px-6 py-2 bg-brand-primary text-white font-semibold rounded-md hover:bg-brand-dark"
                    >
                        Save Preferences
                    </button>
                </div>
            </div>
        </Modal>
    );
};
