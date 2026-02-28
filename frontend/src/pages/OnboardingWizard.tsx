import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@/contexts/UserContext';
import { useToast } from '@/contexts/ToastContext';
import { API_BASE_URL } from '@/config';
import { cn } from '@/lib/utils';
import PersonalInfoForm from '@/components/onboarding/PersonalInfoForm';
import ParentsInfoForm from '@/components/onboarding/ParentsInfoForm';
import GrandparentsInfoForm from '@/components/onboarding/GrandparentsInfoForm';
import SuccessModal from '@/components/onboarding/SuccessModal';
import LoadingResearch from '@/components/onboarding/LoadingResearch';
import WelcomeGuidance from '@/components/onboarding/WelcomeGuidance';
import StepIndicator from '@/components/onboarding/StepIndicator';
import { User, Check } from 'lucide-react';

export default function OnboardingWizard() {
    const { user, updateProfile } = useUser();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [tribes, setTribes] = useState<any[]>([]);
    const [clans, setClans] = useState<any[]>([]);

    const [onboardingData, setOnboardingData] = useState({
        userData: {
            firstName: user?.name?.split(' ')[0] || '',
            lastName: user?.name?.split(' ')[1] || '',
            gender: '' as 'MALE' | 'FEMALE' | '',
            yearOfBirth: '',
            tribeId: '',
            tribeName: '',
            clanId: '',
            clanName: '',
            totem: '',
            address: ''
        },
        motherData: { firstName: '', maidenName: '', yearOfBirth: '', countryOfBirth: '', isAlive: true },
        fatherData: { firstName: '', lastName: '', yearOfBirth: '', countryOfBirth: '', isAlive: true },
        grandparentsData: {
            maternalGrandma: { firstName: '', maidenName: '', isAlive: true },
            maternalGrandpa: { firstName: '', lastName: '', isAlive: true },
            paternalGrandma: { firstName: '', maidenName: '', isAlive: true },
            paternalGrandpa: { firstName: '', lastName: '', isAlive: true }
        }
    });

    useEffect(() => {
        if (user?.hasCompletedOnboarding) {
            navigate('/tree');
        }

        const fetchTribes = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/heritage/tribes`, {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('heritage_token')}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    console.log('Fetched tribes:', data.length);
                    setTribes(data);
                } else {
                    console.error('Tribes fetch failed:', res.status);
                }
            } catch (err) {
                console.error('Failed to fetch tribes:', err);
            }
        };
        fetchTribes();
    }, [user, navigate]);

    useEffect(() => {
        const fetchClans = async () => {
            if (!onboardingData.userData.tribeId) {
                setClans([]);
                return;
            }
            try {
                const res = await fetch(`${API_BASE_URL}/heritage/clans?tribeId=${onboardingData.userData.tribeId}`, {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('heritage_token')}` }
                });
                if (res.ok) setClans(await res.json());
            } catch (err) {
                console.error('Failed to fetch clans');
            }
        };
        fetchClans();
    }, [onboardingData.userData.tribeId]);

    const updateUserData = (field: string, value: any) => {
        setOnboardingData(prev => ({
            ...prev,
            userData: { ...prev.userData, [field]: value }
        }));
    };

    const updateParentData = (type: 'mother' | 'father', field: string, value: any) => {
        setOnboardingData(prev => ({
            ...prev,
            [type + 'Data']: {
                ...prev[type + 'Data' as keyof typeof prev],
                [field]: value
            }
        }));
    };

    const updateGrandparentData = (key: string, field: string, value: any) => {
        setOnboardingData(prev => ({
            ...prev,
            grandparentsData: {
                ...prev.grandparentsData,
                [key]: {
                    ...prev.grandparentsData[key as keyof typeof prev.grandparentsData],
                    [field]: value
                }
            }
        }));
    };

    const handleNext = async () => {
        // Validation logic
        if (step === 1) {
            if (!onboardingData.userData.firstName || !onboardingData.userData.lastName) {
                showToast('Please provide your full name to proceed.', 'error');
                return;
            }
            if (!onboardingData.userData.gender) {
                showToast('Please select your gender.', 'error');
                return;
            }
            if (!onboardingData.userData.tribeId && !onboardingData.userData.tribeName) {
                showToast('Lineage requires a Tribe connection. Please select or create yours.', 'error');
                return;
            }
        } else if (step === 2) {
            if (!onboardingData.motherData.firstName || !onboardingData.fatherData.firstName) {
                showToast('Parents are the bridge to your past. Please provide both names.', 'warning');
                // We allow parents to be partially filled if user really doesn't know, 
                // but let's encourage it. For now, we'll keep it as a warning but allowed?
                // Actually user said "there is a warning".
            }
        }

        if (step < 3) {
            setStep(step + 1);
        } else if (step === 3) {
            setStep(0); // Loading state
            setLoading(true);

            try {
                const response = await fetch(`${API_BASE_URL}/onboarding/complete`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('heritage_token')}`
                    },
                    body: JSON.stringify(onboardingData)
                });

                if (response.ok) {
                    await response.json();
                    const success = await updateProfile({
                        hasCompletedOnboarding: true,
                        onboardingStep: 4
                    });

                    if (success) {
                        setTimeout(() => {
                            setLoading(false);
                            setShowSuccessModal(true);
                        }, 2000);
                    } else {
                        throw new Error('Failed to update profile');
                    }
                } else {
                    showToast('Error saving data. Please try again.', 'error');
                    setStep(3);
                    setLoading(false);
                }
            } catch (error) {
                showToast('Something went wrong.', 'error');
                setStep(3);
                setLoading(false);
            }
        } else if (step === 4) {
            navigate('/tree');
        }
    };

    const handleSuccessModalClose = () => {
        setShowSuccessModal(false);
        setStep(4); // Welcome guidance
    };

    const handleStartTour = () => {
        setShowSuccessModal(false);
        navigate('/tree?tour=true');
    };

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            {/* Header */}
            <header className="border-b border-stone-100 p-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-stone-800 rounded-lg flex items-center justify-center text-white">
                        <span className="font-bold text-xl">H</span>
                    </div>
                    <span className="text-2xl font-bold text-stone-800 tracking-tight">Heritage</span>
                </div>
                <div className="flex items-center gap-4 text-stone-500 font-medium cursor-pointer hover:text-stone-800 transition-colors">
                    <span className="text-xl">🌐</span>
                    <span>English</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center px-4 overflow-y-auto pb-24">
                <div className="w-full max-w-5xl pt-12 text-center space-y-12">
                    {/* Visual Progress - 7 Node Tree */}
                    <div className="relative h-40 flex justify-center items-end gap-2 mb-12">
                        {/* Grandparents Row */}
                        <div className="absolute top-0 flex justify-center gap-4 w-full opacity-30">
                            {[0, 1, 2, 3].map(i => (
                                <div key={i} className={cn("w-10 h-10 rounded-full border-2 border-dashed flex items-center justify-center bg-stone-50", step === 3 && "border-orange-500 bg-orange-50 opacity-100 animate-pulse")}>
                                    <User className="w-5 h-5 text-stone-200" />
                                </div>
                            ))}
                        </div>
                        {/* Parents Row */}
                        <div className="absolute top-16 flex justify-center gap-12 w-full opacity-40">
                            {[0, 1].map(i => (
                                <div key={i} className={cn("w-12 h-12 rounded-full border-2 border-dashed flex items-center justify-center bg-stone-50", step === 2 && "border-orange-500 bg-orange-50 opacity-100 animate-pulse")}>
                                    <User className="w-6 h-6 text-stone-200" />
                                </div>
                            ))}
                        </div>
                        {/* User Node */}
                        <div className={cn("w-16 h-16 rounded-full border-2 flex items-center justify-center shadow-lg transition-all", step === 1 ? "border-stone-800 bg-stone-800 text-white" : "border-stone-200 bg-stone-50 text-stone-300")}>
                            {user?.avatarUrl ? <img src={user.avatarUrl} className="w-full h-full rounded-full object-cover" /> : <User className="w-8 h-8" />}
                            {step > 1 && <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5"><Check className="w-3 h-3 text-white" /></div>}
                        </div>
                    </div>

                    {step === 1 && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
                            <h2 className="text-4xl font-serif font-bold text-stone-800">
                                Welcome, <span className="text-orange-600">{user?.name?.split(' ')[0]}</span>.
                                <br />
                                <span className="text-xl font-medium text-stone-400">Let's start with your own details.</span>
                            </h2>
                            <PersonalInfoForm
                                data={onboardingData.userData}
                                updateData={updateUserData}
                                tribes={tribes}
                                clans={clans}
                            />
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
                            <h2 className="text-3xl font-serif font-bold text-stone-800">
                                Tell us about your parents.
                                <br />
                                <span className="text-lg font-medium text-stone-400">This connects your immediate branch.</span>
                            </h2>
                            <ParentsInfoForm
                                data={{ motherData: onboardingData.motherData, fatherData: onboardingData.fatherData }}
                                updateData={updateParentData}
                            />
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
                            <h2 className="text-3xl font-serif font-bold text-stone-800">
                                And your grandparents?
                                <br />
                                <span className="text-lg font-medium text-stone-400">The deep roots that started it all.</span>
                            </h2>
                            <GrandparentsInfoForm
                                data={onboardingData.grandparentsData}
                                updateData={updateGrandparentData}
                            />
                        </div>
                    )}

                    {step === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 animate-pulse">
                            <LoadingResearch />
                            <h3 className="mt-8 text-xl font-serif text-stone-500 italic">Weaving your family tapestry...</h3>
                        </div>
                    )}

                    {step === 4 && <WelcomeGuidance onComplete={handleNext} />}

                    {step > 0 && step < 4 && (
                        <div className="pt-8">
                            <StepIndicator
                                currentStep={step}
                                totalSteps={3}
                                onNext={handleNext}
                                loading={loading}
                            />
                        </div>
                    )}
                </div>
            </main>

            {/* Success Modal */}
            <SuccessModal
                isOpen={showSuccessModal}
                onClose={handleSuccessModalClose}
                onStartTour={handleStartTour}
                userName={user?.name || ''}
                personCount={7}
            />

            <style>{`
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 20s linear infinite;
                }
            `}</style>
        </div>
    );
}
