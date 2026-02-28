import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '@/contexts/UserContext';
import { X, Send, Mic, MicOff, Baby, Brain, Volume2, Loader2, TreePine } from 'lucide-react';

const AI_SERVICE_URL = 'http://localhost:8000';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

function generateSessionId() {
    return Math.random().toString(36).substring(2, 15);
}

export default function HeritageChatBot() {
    const { user } = useUser();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '0',
            role: 'assistant',
            content: `Hello${user?.name ? ', ' + user.name.split(' ')[0] : ''}! 👋 I am your Heritage Nexus AI — your personal family heritage advisor. I know your entire family tree and can answer questions like:\n\n• "Who is my grandfather?"\n• "How many siblings do I have?"\n• "How old is Abarinde?"\n• "Who are the children of Banyangiraki?"\n\nAsk me anything about your lineage!`,
            timestamp: new Date(),
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [childMode, setChildMode] = useState(false);
    const [voiceMode, setVoiceMode] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [sessionId] = useState(generateSessionId);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = useCallback(async (text: string) => {
        if (!text.trim() || !user?.id) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: text.trim(),
            timestamp: new Date(),
        };

        const aiMsgId = (Date.now() + 1).toString();
        const placeholderAiMsg: Message = {
            id: aiMsgId,
            role: 'assistant',
            content: '',
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMsg, placeholderAiMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const res = await fetch(`${AI_SERVICE_URL}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: user.id,
                    message: text,
                    session_id: sessionId,
                    child_mode: childMode,
                    voice_mode: voiceMode,
                }),
            });

            if (!res.ok || !res.body) throw new Error('AI service unavailable');

            const reader = res.body.getReader();
            const decoder = new TextDecoder('utf-8');
            let fullText = '';

            setIsLoading(false); // Stop loading animation once stream starts

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                const chunkText = decoder.decode(value, { stream: true });
                const lines = chunkText.split('\n');

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const dataStr = line.replace('data: ', '').trim();
                        if (dataStr === '[DONE]') {
                            break;
                        }
                        if (dataStr) {
                            try {
                                const parsed = JSON.parse(dataStr);
                                if (parsed.chunk) {
                                    fullText += parsed.chunk;
                                    setMessages(prev => prev.map(msg =>
                                        msg.id === aiMsgId ? { ...msg, content: fullText } : msg
                                    ));
                                }
                            } catch (e) {
                                // Ignore unparseable chunks
                            }
                        }
                    }
                }
            }

            // TTS in voice mode *after* stream finishes
            if (voiceMode && 'speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(fullText);
                utterance.rate = 0.95;
                window.speechSynthesis.speak(utterance);
            }
        } catch (err) {
            setMessages(prev => {
                // Remove the empty placeholder message on error
                const filtered = prev.filter(m => m.id !== aiMsgId);
                return [...filtered, {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: '⚠️ I am having trouble connecting to the AI service. Please ensure it is running on port 8000.',
                    timestamp: new Date(),
                }];
            });
        } finally {
            setIsLoading(false);
        }
    }, [user, sessionId, childMode, voiceMode]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);
            chunksRef.current = [];

            recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
            recorder.onstop = async () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                const formData = new FormData();
                formData.append('audio', blob, 'recording.webm');

                try {
                    const res = await fetch(`${AI_SERVICE_URL}/voice/transcribe`, {
                        method: 'POST',
                        body: formData,
                    });
                    const data = await res.json();
                    if (data.text) sendMessage(data.text);
                } catch {
                    setMessages(prev => [...prev, {
                        id: Date.now().toString(),
                        role: 'assistant',
                        content: '⚠️ Voice transcription failed.',
                        timestamp: new Date(),
                    }]);
                }
                stream.getTracks().forEach(t => t.stop());
            };

            recorder.start();
            mediaRecorderRef.current = recorder;
            setIsRecording(true);
        } catch {
            alert('Microphone access denied.');
        }
    };

    const stopRecording = () => {
        mediaRecorderRef.current?.stop();
        setIsRecording(false);
    };

    const formatMessage = (text: string) => {
        return text.split('\n').map((line, i) => (
            <span key={i}>
                {line}
                {i < text.split('\n').length - 1 && <br />}
            </span>
        ));
    };

    return (
        <>
            {/* FAB Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
                    >
                        <TreePine className="w-7 h-7" />
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white animate-pulse" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed bottom-6 right-6 z-50 w-[400px] h-[600px] bg-white rounded-3xl shadow-2xl border border-stone-100 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-stone-900 to-amber-900 px-5 py-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center">
                                    <TreePine className="w-5 h-5 text-amber-300" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm">Heritage Nexus AI</p>
                                    <p className="text-amber-300 text-xs">Your personal lineage advisor</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {/* Child Mode Toggle */}
                                <button
                                    onClick={() => setChildMode(v => !v)}
                                    title={childMode ? 'Child Mode ON' : 'Child Mode OFF'}
                                    className={`p-2 rounded-xl transition-all ${childMode ? 'bg-yellow-400/30 text-yellow-300' : 'text-stone-400 hover:text-white'}`}
                                >
                                    <Baby className="w-4 h-4" />
                                </button>
                                {/* Voice Mode Toggle */}
                                <button
                                    onClick={() => setVoiceMode(v => !v)}
                                    title={voiceMode ? 'Voice Mode ON' : 'Voice Mode OFF'}
                                    className={`p-2 rounded-xl transition-all ${voiceMode ? 'bg-blue-400/30 text-blue-300' : 'text-stone-400 hover:text-white'}`}
                                >
                                    <Volume2 className="w-4 h-4" />
                                </button>
                                <button onClick={() => setIsOpen(false)} className="p-2 text-stone-400 hover:text-white transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Mode badges */}
                        {(childMode || voiceMode) && (
                            <div className="flex gap-2 px-4 py-2 bg-stone-50 border-b border-stone-100">
                                {childMode && (
                                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full flex items-center gap-1">
                                        <Baby className="w-3 h-3" /> Child Mode
                                    </span>
                                )}
                                {voiceMode && (
                                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-blue-100 text-blue-700 rounded-full flex items-center gap-1">
                                        <Volume2 className="w-3 h-3" /> Voice Mode
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    {msg.role === 'assistant' && (
                                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mr-2 shrink-0 mt-1">
                                            <Brain className="w-4 h-4 text-white" />
                                        </div>
                                    )}
                                    <div
                                        className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                            ? 'bg-stone-900 text-white rounded-tr-sm'
                                            : 'bg-white text-stone-800 shadow-sm rounded-tl-sm border border-stone-100'
                                            }`}
                                    >
                                        {formatMessage(msg.content)}
                                        <p className={`text-[10px] mt-1.5 ${msg.role === 'user' ? 'text-stone-400' : 'text-stone-300'}`}>
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            ))}

                            {/* Typing indicator */}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mr-2 shrink-0">
                                        <Brain className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="bg-white border border-stone-100 shadow-sm px-4 py-3 rounded-2xl rounded-tl-sm">
                                        <div className="flex gap-1 items-center">
                                            <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-4 border-t border-stone-100 bg-white">
                            <div className="flex gap-2 items-end">
                                <textarea
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    onKeyDown={e => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            sendMessage(input);
                                        }
                                    }}
                                    placeholder={childMode ? "Ask me anything, little one! 🌟" : "Ask about your family lineage..."}
                                    rows={1}
                                    className="flex-1 resize-none bg-stone-50 border border-stone-200 rounded-2xl px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                                />
                                <button
                                    onClick={isRecording ? stopRecording : startRecording}
                                    className={`p-3 rounded-2xl transition-all ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'}`}
                                >
                                    {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                                </button>
                                <button
                                    onClick={() => sendMessage(input)}
                                    disabled={isLoading || !input.trim()}
                                    className="p-3 rounded-2xl bg-stone-900 text-white hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                                >
                                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
