import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

// Pages
import Dashboard from '@/components/dashboard/DashboardPage';
import Login from '@/pages/Login';
import Users from '@/pages/Users';
import Settings from '@/pages/Settings';
import LandingPage from '@/pages/LandingPage';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import LoadingScreen from '@/components/common/LoadingScreen';
import OnboardingWizard from '@/pages/OnboardingWizard';
import Register from '@/pages/Register';

// Contexts
import { UserProvider, useUser } from '@/contexts/UserContext';
import { ToastProvider } from './contexts/ToastContext';
import { SearchProvider } from './contexts/SearchContext';
import { HeritageProvider } from './contexts/HeritageContext';
// Heritage Pages
import TreeView from '@/pages/TreeView';
import TribesExplorer from '@/pages/TribesExplorer';
import MemoryVault from '@/pages/MemoryVault';
import EventsManager from '@/pages/EventsManager';
import TribePortal from '@/pages/TribePortal';
import VerificationCenter from '@/pages/VerificationCenter';
import Reports from '@/pages/Reports';
import PhotosPage from '@/pages/PhotosPage';
import RelativeProfile from '@/pages/RelativeProfile';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import CookieConsent from '@/components/common/CookieConsent';
import NetworkStatus from '@/components/common/NetworkStatus';
import HeritageChatBot from '@/components/ai/HeritageChatBot';

const NotFound = () => (
    <div className="p-4 text-center py-20">
        <h1 className="text-2xl font-bold mb-4">404 - Page Not Found</h1>
        <Link to="/" className="text-stone-700 font-bold underline">Go back home</Link>
    </div>
);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { user, loading } = useUser();
    if (loading) return <LoadingScreen />;
    if (!user) return <Navigate to="/login" replace />;

    // Redirect to onboarding if not completed and not already there
    if (!user.hasCompletedOnboarding && window.location.pathname !== '/onboarding') {
        return <Navigate to="/onboarding" replace />;
    }

    return <>{children}</>;
};

function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={<LoadingScreen />}>
                <UserProvider>
                    <HeritageProvider>
                        <SearchProvider>
                            <ToastProvider>
                                <Routes>
                                    <Route path="/" element={<LandingPage />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/register" element={<Register />} />
                                    <Route path="/portal" element={<TribePortal />} />
                                    <Route path="/forgot-password" element={<ForgotPassword />} />
                                    <Route path="/reset-password/:token" element={<ResetPassword />} />
                                    <Route path="/onboarding" element={<ProtectedRoute><OnboardingWizard /></ProtectedRoute>} />

                                    <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                                        <Route path="/dashboard" element={<Dashboard />} />
                                        <Route path="/tree" element={<TreeView />} />
                                        <Route path="/photos" element={<PhotosPage />} />
                                        <Route path="/tribes" element={<TribesExplorer />} />
                                        <Route path="/vault" element={<MemoryVault />} />
                                        <Route path="/events" element={<EventsManager />} />
                                        <Route path="/verification" element={<VerificationCenter />} />
                                        <Route path="/users" element={<Users />} />
                                        <Route path="/reports" element={<Reports />} />
                                        <Route path="/settings" element={<Settings />} />
                                        <Route path="/relative/:id" element={<RelativeProfile />} />
                                        <Route path="/privacy" element={<PrivacyPolicy />} />
                                    </Route>

                                    <Route path="*" element={<NotFound />} />
                                </Routes>
                                <CookieConsent />
                                <HeritageChatBot />
                                <NetworkStatus />
                            </ToastProvider>
                        </SearchProvider>
                    </HeritageProvider>
                </UserProvider>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;
