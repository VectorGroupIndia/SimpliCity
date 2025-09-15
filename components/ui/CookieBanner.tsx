import React, { useState, useEffect } from 'react';

interface CookieBannerProps {
    openModifyModal: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ openModifyModal }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if the user has already made a choice
        const cookieConsent = localStorage.getItem('cookie_consent');
        if (!cookieConsent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie_consent', 'accepted');
        setIsVisible(false);
    };

    const handleReject = () => {
        localStorage.setItem('cookie_consent', 'rejected');
        setIsVisible(false);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-4 z-50 shadow-lg">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-center sm:text-left">
                    We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
                </p>
                <div className="flex-shrink-0 flex space-x-2">
                    <button
                        onClick={handleAccept}
                        className="px-4 py-2 text-sm font-semibold bg-brand-accent text-brand-dark rounded-md hover:bg-yellow-400"
                    >
                        Accept
                    </button>
                    <button
                        onClick={handleReject}
                        className="px-4 py-2 text-sm font-semibold bg-gray-600 rounded-md hover:bg-gray-500"
                    >
                        Reject
                    </button>
                     <button
                        onClick={openModifyModal}
                        className="px-4 py-2 text-sm font-semibold bg-transparent border border-gray-400 rounded-md hover:bg-gray-700"
                    >
                        Modify
                    </button>
                </div>
            </div>
        </div>
    );
};