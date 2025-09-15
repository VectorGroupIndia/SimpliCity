import React, { useState, useContext, useRef, useEffect } from 'react';
import { UserRole, Page, User } from '../../types';
import { AuthContext } from '../../context/AuthContext';
import { INDIAN_LANGUAGES, PREDEFINED_USERS } from '../../constants';
import { MenuIcon, XIcon, ChevronDownIcon, CheckCircleIcon } from '../ui/Icons';

interface HeaderProps {
    setPage: (page: Page) => void;
}

const Logo: React.FC<{ setPage: (page: Page) => void }> = ({ setPage }) => (
    <button onClick={() => setPage('home')} className="flex items-center space-x-2">
        <svg className="h-8 w-8 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
        <span className="text-2xl font-bold text-brand-dark">Civic Voice</span>
    </button>
);

const LanguageDropdown: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(INDIAN_LANGUAGES[0]);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary"
            >
                {selectedLanguage.name}
                <ChevronDownIcon className="w-5 h-5 ml-2 -mr-1" />
            </button>
            {isOpen && (
                <div className="absolute right-0 w-48 mt-2 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                        {INDIAN_LANGUAGES.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    setSelectedLanguage(lang);
                                    setIsOpen(false);
                                }}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                role="menuitem"
                            >
                                {lang.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const getDashboardPageForRole = (role: UserRole): Page => {
    switch (role) {
        case UserRole.ADMIN:
            return 'admin-dashboard';
        case UserRole.CITIZEN:
            return 'citizen-dashboard';
        case UserRole.GOVERNMENT_OFFICIAL:
            return 'government-dashboard';
        case UserRole.NGO:
        case UserRole.CSR:
        case UserRole.HOUSING_SOCIETY:
        case UserRole.COMMUNITY_LEADER:
            return 'community-dashboard';
        case UserRole.JOURNALIST:
             return 'data-dashboard';
        default:
            return 'profile';
    }
};

const ProfileMenu: React.FC<{ setPage: (page: Page) => void }> = ({ setPage }) => {
    const [isOpen, setIsOpen] = useState(false);
    const authContext = useContext(AuthContext);
    const dropdownRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (!authContext?.user) return null;
    const { user, logout } = authContext;

    const handleDashboardClick = () => {
        const dashboardPage = getDashboardPageForRole(user.role);
        setPage(dashboardPage);
        setIsOpen(false);
    };
    
    return (
         <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2">
                 <img src={user.avatarUrl} alt="User Avatar" className="h-8 w-8 rounded-full" />
                 <span className="font-medium text-sm text-gray-700 hidden sm:block">Welcome, {user.name.split(' ')[0]}</span>
                 <ChevronDownIcon className="h-5 w-5 text-gray-500"/>
            </button>
            {isOpen && (
                <div className="absolute right-0 w-48 mt-2 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                    <div className="py-1" role="menu" aria-orientation="vertical">
                         <button onClick={handleDashboardClick} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">
                           My Dashboard
                         </button>
                         <button onClick={() => { setPage('profile'); setIsOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">
                           Profile Details
                         </button>
                         <button onClick={() => { logout(); setIsOpen(false); setPage('home'); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">
                           Logout
                         </button>
                    </div>
                </div>
            )}
        </div>
    )
}

const getUserDisplayName = (user: User): string => {
    if (user.role === UserRole.GOVERNMENT_OFFICIAL) {
        const details = [];
        if (user.governmentLevel) details.push(user.governmentLevel);
        if (user.department) details.push(user.department);
        if (user.isGovAdmin) details.push('Admin');
        
        if (details.length > 0) {
            return `${user.role} (${details.join(', ')})`;
        }
    }
    return user.role;
};


const UserSwitcher: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const authContext = useContext(AuthContext);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelectUser = (userId: string) => {
        authContext?.switchUser(userId);
        setIsOpen(false);
    };

    const currentUser = authContext?.user;

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="px-4 py-2 text-sm font-medium text-white bg-brand-primary border border-transparent rounded-md hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary flex items-center"
            >
                {currentUser ? 'Switch User' : 'Login As...'}
                <ChevronDownIcon className="w-5 h-5 ml-2 -mr-1" />
            </button>
            {isOpen && (
                <div className="absolute right-0 w-72 mt-2 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                    <div className="py-1" role="menu" aria-orientation="vertical">
                        {PREDEFINED_USERS.map((user) => {
                            const isCurrentUser = currentUser?.id === user.id;
                            return (
                                <button
                                    key={user.id}
                                    onClick={() => handleSelectUser(user.id)}
                                    className={`flex items-center w-full text-left px-4 py-2 text-sm transition-colors ${
                                        isCurrentUser
                                            ? 'bg-brand-light font-bold text-brand-primary'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                    role="menuitem"
                                >
                                    <img src={user.avatarUrl} alt={user.role} className="h-8 w-8 rounded-full mr-3 flex-shrink-0" />
                                    <span className="truncate flex-grow">{getUserDisplayName(user)}</span>
                                    {isCurrentUser && <CheckCircleIcon className="h-5 w-5 text-green-500 flex-shrink-0" />}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};


export const Header: React.FC<HeaderProps> = ({ setPage }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const authContext = useContext(AuthContext);

    if (!authContext) {
        return null; // or a loading state
    }
    const { user } = authContext;

    const getNavLinks = () => {
        const baseLinks = [
            { name: 'Home', page: 'home' as Page },
            { name: 'Submissions', page: 'submissions' as Page },
            { name: 'Public Dashboard', page: 'public-dashboard' as Page },
            { name: 'Data Dashboard', page: 'data-dashboard' as Page },
            { name: 'Map', page: 'map' as Page },
            { name: 'Service Matrix', page: 'service-matrix' as Page },
            { name: 'Escalation Matrix', page: 'escalation-matrix' as Page },
            { name: 'Contact Us', page: 'contact' as Page },
        ];

        if (user) {
            const dashboardPage = getDashboardPageForRole(user.role);
            let dashboardLinkName = 'My Dashboard'; // Default name

            // Customize link name based on role for a more tailored experience
            switch (user.role) {
                case UserRole.ADMIN:
                    dashboardLinkName = 'Admin Panel';
                    break;
                case UserRole.GOVERNMENT_OFFICIAL:
                    dashboardLinkName = 'Govt. Dashboard';
                    break;
                case UserRole.NGO:
                case UserRole.CSR:
                case UserRole.COMMUNITY_LEADER:
                case UserRole.HOUSING_SOCIETY:
                     dashboardLinkName = 'Community Hub';
                    break;
            }

            const dashboardLink = { name: dashboardLinkName, page: dashboardPage };
            baseLinks.splice(1, 0, dashboardLink);
        }
        
        return baseLinks;
    };

    const navLinks = getNavLinks();

    const renderNavLinks = (isMobile: boolean) => (
        <nav className={`flex ${isMobile ? 'flex-col space-y-2' : 'items-center space-x-6'}`}>
            {navLinks.map((link) => (
                <button
                    key={link.name}
                    onClick={() => {
                      setPage(link.page)
                      if(isMobile) setIsMobileMenuOpen(false);
                    }}
                    className={`${isMobile ? 'text-left w-full p-2 rounded' : ''} text-gray-600 hover:text-brand-primary font-medium transition-colors`}
                >
                    {link.name}
                </button>
            ))}
        </nav>
    );
    
    return (
        <header className="bg-white shadow-sm sticky top-0 z-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Logo setPage={setPage} />
                    </div>
                    <div className="hidden md:flex items-center space-x-6">
                        {renderNavLinks(false)}
                        <div className="flex items-center space-x-4">
                            {user && <ProfileMenu setPage={setPage} />}
                            <UserSwitcher />
                            <LanguageDropdown />
                        </div>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                           {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                 <div className="md:hidden px-4 pt-2 pb-4 space-y-4 bg-white border-t">
                    {renderNavLinks(true)}
                    <div className="border-t pt-4 space-y-3">
                        {user ? (
                             <div className="flex flex-col items-start space-y-3">
                                <ProfileMenu setPage={setPage} />
                                <UserSwitcher />
                                <LanguageDropdown />
                            </div>
                        ) : (
                            <>
                            <UserSwitcher />
                            <LanguageDropdown />
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};