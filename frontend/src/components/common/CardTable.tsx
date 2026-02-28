import React from 'react';
import { Card } from '@/components/ui/Card';
import { Search } from 'lucide-react';

interface CardTableProps {
    children: React.ReactNode;
    searchQuery?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    action?: React.ReactNode;
}

export default function CardTable({
    children,
    searchQuery,
    onSearchChange,
    searchPlaceholder = "Search...",
    action
}: CardTableProps) {
    return (
        <Card className="shadow-card border-none overflow-hidden">
            {(onSearchChange || action) && (
                <div className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    {onSearchChange && (
                        <div className="relative w-full sm:w-72">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                                placeholder={searchPlaceholder}
                                className="w-full pl-10 pr-4 py-2 bg-transparent border border-input rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-muted-foreground"
                            />
                        </div>
                    )}
                    {action}
                </div>
            )}
            <div className="overflow-x-auto">
                <table className="w-full">
                    {children}
                </table>
            </div>
            {/* Optional: Add Pagination footer here later */}
        </Card>
    );
}
