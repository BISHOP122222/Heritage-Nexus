import { useState, useEffect } from 'react';
import { useHeritage, Comment } from '@/contexts/HeritageContext';
import { useUser } from '@/contexts/UserContext';
import { MessageSquare, Send, User } from 'lucide-react';
import { getImageUrl } from '@/config';
import { formatDistanceToNow } from 'date-fns';

interface CommentSectionProps {
    memoryId?: string;
    relativeId?: string;
}

export default function CommentSection({ memoryId, relativeId }: CommentSectionProps) {
    const { fetchComments, addComment } = useHeritage();
    const { user } = useUser();
    console.log('[CommentSection] Loading for user:', user?.name);
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const loadComments = async () => {
        setFetching(true);
        const data = await fetchComments({ memoryId, relativeId });
        setComments(data);
        setFetching(false);
    };

    useEffect(() => {
        loadComments();
    }, [memoryId, relativeId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim() || loading) return;

        setLoading(true);
        const result = await addComment({
            content: newComment,
            memoryId,
            relativeId
        });

        if (result) {
            setComments(prev => [result, ...prev]);
            setNewComment('');
        }
        setLoading(false);
    };

    return (
        <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-stone-400 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Guestbook & Tributes
            </h4>

            {/* Comment Input */}
            <form onSubmit={handleSubmit} className="relative">
                <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Leave a tribute or share a memory..."
                    className="w-full p-4 pr-12 bg-stone-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-stone-200 outline-none resize-none min-h-[100px]"
                />
                <button
                    disabled={loading || !newComment.trim()}
                    className="absolute bottom-4 right-4 p-2 bg-stone-800 text-white rounded-xl hover:bg-stone-700 transition-all disabled:opacity-50"
                >
                    <Send className="w-4 h-4" />
                </button>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
                {fetching ? (
                    <div className="py-10 text-center text-stone-300 italic text-sm">Loading tributes...</div>
                ) : comments.length > 0 ? (
                    comments.map(comment => (
                        <div key={comment.id} className="group relative bg-white p-4 rounded-2xl border border-stone-50 hover:shadow-sm transition-all">
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center shrink-0 overflow-hidden">
                                    {comment.author.avatarUrl ? (
                                        <img src={getImageUrl(comment.author.avatarUrl)} className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-4 h-4 text-stone-300" />
                                    )}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-bold text-stone-800">{comment.author.name}</p>
                                        <p className="text-[10px] text-stone-400">
                                            {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                                        </p>
                                    </div>
                                    <p className="text-sm text-stone-600 leading-relaxed font-serif">
                                        {comment.content}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-10 text-center text-stone-300 italic text-sm border-2 border-dashed border-stone-50 rounded-[2rem]">
                        Silence remains where stories should thrive. Be the first to share.
                    </div>
                )}
            </div>
        </div>
    );
}
