import { Compass, Users, Camera, Calendar } from 'lucide-react';

interface WelcomeGuidanceProps {
    onComplete: () => void;
}

export default function WelcomeGuidance({ onComplete }: WelcomeGuidanceProps) {
    const features = [
        {
            icon: <Users className="w-12 h-12 text-stone-400" />,
            title: "Family tree",
            description: "Create, update and grow your family tree. Invite family members to contribute."
        },
        {
            icon: <Compass className="w-12 h-12 text-stone-400" />,
            title: "Family history",
            description: "Search billions of historical records to find information about your ancestors."
        },
        {
            icon: <Camera className="w-12 h-12 text-stone-400" />,
            title: "Family photos",
            description: "Post, tag and share family photos. Create a Timebook or a cool Slideshow."
        },
        {
            icon: <Calendar className="w-12 h-12 text-stone-400" />,
            title: "Family events",
            description: "View and post family events. Enter birthdays, wedding anniversaries and more."
        }
    ];

    return (
        <div className="w-full max-w-5xl mx-auto py-12 px-6">
            <div className="space-y-4 mb-16">
                <h1 className="text-3xl font-bold text-stone-800">Congratulations, you're ready to start.</h1>
                <p className="text-xl text-stone-600">What can you do on your family site? Here's some guidance on the site's main areas.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                {features.map((feature, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center space-y-4">
                        <div className="w-32 h-32 rounded-full border-8 border-stone-50 flex items-center justify-center p-4 bg-white shadow-inner">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold text-stone-800">{feature.title}</h3>
                        <p className="text-sm text-stone-500 leading-relaxed">{feature.description}</p>
                    </div>
                ))}
            </div>

            <div className="space-y-6">
                <p className="text-2xl text-stone-700">And there's much more... Enjoy!</p>
                <button
                    onClick={onComplete}
                    className="bg-[#FF6B35] hover:bg-[#E85A24] text-white px-10 py-3 rounded-md font-bold text-lg transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 transform transition-transform"
                >
                    Go to my family tree
                </button>
            </div>
        </div>
    );
}
