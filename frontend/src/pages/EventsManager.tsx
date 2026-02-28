import { useEffect, useState } from 'react';
import { useHeritage, FamilyEvent } from '@/contexts/HeritageContext';
import { Calendar, MapPin, Users, Heart, ArrowRight, Plus, Clock } from 'lucide-react';
import AddEventModal from '@/components/modals/AddEventModal';
import EventDetailModal from '@/components/modals/EventDetailModal';
import { motion } from 'framer-motion';

export default function EventsManager() {
    const { fetchEvents, events, loading } = useHeritage();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<FamilyEvent | null>(null);

    useEffect(() => {
        fetchEvents();
    }, []);

    const upcomingEvents = events.filter(e => new Date(e.date) >= new Date());
    const pastEvents = events.filter(e => new Date(e.date) < new Date());

    return (
        <div className="space-y-10 max-w-6xl mx-auto pb-20">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800 font-serif tracking-tight">Family Events & Reunions</h1>
                    <p className="text-stone-500">Nurturing bonds Through togetherness</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="px-6 py-3 bg-stone-800 text-white rounded-2xl font-bold shadow-xl shadow-stone-800/10 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Organize Gathering
                    </button>
                </div>
            </header>

            {loading && !events.length ? (
                <div className="py-20 text-center italic text-stone-500 lg:p-40 bg-white rounded-[3rem] shadow-sm font-serif text-2xl flex flex-col items-center gap-4">
                    <div className="w-8 h-8 rounded-full border-2 border-stone-200 border-t-stone-800 animate-spin" />
                    Gathering upcoming celebrations...
                </div>
            ) : (
                <>
                    {/* Featured/Next Event */}
                    {upcomingEvents.length > 0 && (
                        <div
                            onClick={() => setSelectedEvent(upcomingEvents[0])}
                            className="relative group cursor-pointer overflow-hidden rounded-[3rem] shadow-2xl bg-stone-900 aspect-[21/9] flex flex-col justify-end p-10 text-white"
                        >
                            <div className="absolute inset-0 bg-stone-800 opacity-20 group-hover:scale-105 transition-transform duration-1000 uppercase text-xs italic flex items-center justify-center tracking-[4rem] pointer-events-none">Heritage</div>
                            <div className="absolute top-10 right-10 flex gap-2">
                                <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">Next Event</div>
                            </div>

                            <div className="relative z-10 space-y-4 max-w-2xl">
                                <div className="flex items-center gap-4 text-amber-200 uppercase font-bold tracking-widest text-xs">
                                    <Calendar className="w-4 h-4" /> {new Date(upcomingEvents[0].date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight">
                                    {upcomingEvents[0].title}
                                </h2>
                                <p className="text-white/60 text-lg line-clamp-2 max-w-xl font-light italic">
                                    {upcomingEvents[0].description}
                                </p>
                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
                                    <div className="flex items-center gap-2 text-sm">
                                        <MapPin className="w-5 h-5 text-amber-200" /> {upcomingEvents[0].location}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <Users className="w-5 h-5 text-amber-200" /> {upcomingEvents[0]._count?.attendees || 0} Attending
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Timeline Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <section className="space-y-6">
                            <div className="flex items-center gap-3 text-stone-400">
                                <Heart className="w-4 h-4" />
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Upcoming Celebrations</h3>
                            </div>
                            <div className="space-y-4">
                                {upcomingEvents.length > 0 ? (
                                    // If we have a featured event (index 0), show remaining events. If only 1 exists, slice returns empty array, which is fine.
                                    // Wait, the design usually implies the grid shows "Upcoming" vs "Archived". 
                                    // If user clicks the featured one, it opens.
                                    // Should we duplicate the featured one in the list? Probably not.
                                    // So slice(1) is correct if index 0 is featured.
                                    // BUT if user creates a new event, it might become index 0.
                                    upcomingEvents.slice(1).map(event => (
                                        <EventCard key={event.id} event={event} onClick={() => setSelectedEvent(event)} />
                                    ))
                                ) : null}

                                {upcomingEvents.length <= 1 && (
                                    <div className="p-8 text-center border-2 border-dashed border-stone-100 rounded-3xl text-stone-300 italic text-sm">
                                        No other upcoming events scheduled.
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="space-y-6">
                            <div className="flex items-center gap-3 text-stone-400">
                                <Clock className="w-4 h-4" />
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Archived Memories</h3>
                            </div>
                            <div className="space-y-4 opacity-70">
                                {pastEvents.length > 0 ? pastEvents.map(event => (
                                    <EventCard key={event.id} event={event} onClick={() => setSelectedEvent(event)} />
                                )) : (
                                    <div className="p-8 text-center border-2 border-dashed border-stone-100 rounded-3xl text-stone-300 italic text-sm">
                                        The history logs are currently empty.
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>
                </>
            )}

            <AddEventModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
            <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
        </div>
    );
}

function EventCard({ event, onClick }: { event: FamilyEvent, onClick: () => void }) {
    const date = new Date(event.date);
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onClick}
            className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100 hover:shadow-md transition-all group cursor-pointer flex gap-5 items-center hover:-translate-y-0.5"
        >
            <div className="shrink-0 w-16 h-16 rounded-2xl bg-stone-50 flex flex-col items-center justify-center border border-stone-100 group-hover:bg-stone-800 group-hover:border-stone-800 group-hover:text-white transition-all">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 leading-none mb-1">{date.toLocaleString('default', { month: 'short' })}</span>
                <span className="text-xl font-bold leading-none">{date.getDate()}</span>
            </div>
            <div className="flex-1 space-y-1">
                <h4 className="font-bold text-stone-800 group-hover:text-amber-600 transition-colors">{event.title}</h4>
                <div className="flex items-center gap-3 text-[10px] text-stone-400 font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location || 'TBD'}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {event._count?.attendees || 0} RSVPs</span>
                </div>
            </div>
            <ArrowRight className="w-5 h-5 text-stone-200 group-hover:text-stone-800 transition-colors" />
        </motion.div>
    );
}


