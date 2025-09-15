import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { PublicDashboardPage } from './components/dashboard/PublicDashboardPage';
import { DataDashboardPage } from './components/dashboard/DataDashboardPage';
import { PolicyDisplayPage } from './components/pages/PolicyDisplayPage';
import { MapPage } from './components/pages/MapPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { SubmissionsPage } from './components/pages/SubmissionsPage';
import { AdminDashboardPage } from './components/pages/AdminDashboardPage';
import { AdminProfileSettingsPage } from './components/pages/AdminProfileSettingsPage';
import { CitizenDashboardPage } from './components/pages/CitizenDashboardPage';
import { GovernmentDashboardPage } from './components/pages/GovernmentDashboardPage';
import { CommunityDashboardPage } from './components/pages/CommunityDashboardPage';
import { ServiceMatrixPage } from './components/pages/ServiceMatrixPage';
import { EscalationMatrixPage } from './components/pages/EscalationMatrixPage';
import { AuditLogPage } from './components/pages/AuditLogPage';
import { CookieBanner } from './components/ui/CookieBanner';
import { CookieSettingsModal } from './components/ui/CookieSettingsModal';
import { AuthProvider } from './context/AuthContext';
import { OfflineProvider } from './context/OfflineContext';
import { OfflineIndicator } from './components/ui/OfflineIndicator';
import { Page } from './types';
import { POLICIES, MOCK_SUBMISSIONS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isCookieSettingsModalOpen, setIsCookieSettingsModalOpen] = useState(false);

  useEffect(() => {
    // On first load, cache the initial set of submissions to make them available offline.
    if (!localStorage.getItem('cached_submissions')) {
        localStorage.setItem('cached_submissions', JSON.stringify(MOCK_SUBMISSIONS));
    }
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setPage={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'submissions':
        return <SubmissionsPage />;
      case 'public-dashboard':
        return <PublicDashboardPage />;
      case 'data-dashboard':
        return <DataDashboardPage />;
      case 'map':
        return <MapPage />;
       case 'service-matrix':
        return <ServiceMatrixPage />;
      case 'escalation-matrix':
        return <EscalationMatrixPage />;
      case 'profile':
        return <ProfilePage setPage={setCurrentPage} />;
      case 'citizen-dashboard':
        return <CitizenDashboardPage setPage={setCurrentPage} />;
      case 'government-dashboard':
        return <GovernmentDashboardPage setPage={setCurrentPage} />;
      case 'community-dashboard':
        return <CommunityDashboardPage setPage={setCurrentPage} />;
      case 'admin-dashboard':
        return <AdminDashboardPage setPage={setCurrentPage} />;
      case 'admin-profile-settings':
        return <AdminProfileSettingsPage setPage={setCurrentPage} />;
      case 'audit-log':
        return <AuditLogPage setPage={setCurrentPage} />;
      case 'how-to-use':
      case 'ip-policy':
      case 'terms-conditions':
      case 'privacy-policy':
      case 'data-policy':
        return <PolicyDisplayPage policyKey={currentPage} />;
      default:
        return <HomePage setPage={setCurrentPage} />;
    }
  };

  return (
    <AuthProvider>
      <OfflineProvider>
        <div className="flex flex-col min-h-screen">
          <Header setPage={setCurrentPage} />
          <OfflineIndicator />
          <main className="flex-grow">
            {renderPage()}
          </main>
          <Footer setPage={setCurrentPage} />
          
          <CookieBanner openModifyModal={() => setIsCookieSettingsModalOpen(true)} />
          
          <CookieSettingsModal
              isOpen={isCookieSettingsModalOpen}
              onClose={() => setIsCookieSettingsModalOpen(false)}
          />
        </div>
      </OfflineProvider>
    </AuthProvider>
  );
};

export default App;