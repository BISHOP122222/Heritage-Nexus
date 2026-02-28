import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface AppWidgetSummaryProps {
    title: string;
    total: number | string;
    icon: LucideIcon;
    color?: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
    className?: string;
    chart?: {
        series: number[];
        colors?: string[];
    };
}

export default function AppWidgetSummary({
    title,
    total,
    icon: Icon,
    color = 'primary',
    className,
    ...other
}: AppWidgetSummaryProps) {
    const theme = {
        primary: 'bg-primary/10 text-primary shadow-primary/20',
        secondary: 'bg-secondary/10 text-secondary shadow-secondary/20',
        info: 'bg-accent/10 text-accent shadow-accent/20',
        success: 'bg-green-50 text-green-600',
        warning: 'bg-amber-50 text-amber-600',
        error: 'bg-red-50 text-red-600',
    };

    return (
        <Card
            className={cn(
                'flex items-center p-6 shadow-card hover:shadow-lg transition-shadow duration-300',
                className
            )}
            {...other}
        >
            <div className="flex-grow">
                <h6 className="text-sm font-semibold text-muted-foreground mb-1">{title}</h6>
                <h3 className="text-2xl font-bold text-foreground">{total.toLocaleString()}</h3>
            </div>

            <div
                className={cn(
                    'flex items-center justify-center w-12 h-12 rounded-full shadow-sm',
                    theme[color]
                )}
            >
                <Icon width={24} height={24} />
            </div>
        </Card>
    );
}
