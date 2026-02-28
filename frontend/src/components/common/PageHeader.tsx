import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbLink {
    name: string;
    href?: string;
}

interface PageHeaderProps {
    title: string;
    breadcrumbs?: BreadcrumbLink[];
    action?: React.ReactNode;
    className?: string;
}

export default function PageHeader({ title, breadcrumbs = [], action, className }: PageHeaderProps) {
    return (
        <div className={cn("flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8", className)}>
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground">{title}</h2>
                {breadcrumbs.length > 0 && (
                    <nav className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                        {breadcrumbs.map((crumb, index) => (
                            <div key={index} className="flex items-center gap-2">
                                {index > 0 && <ChevronRight className="w-4 h-4" />}
                                {crumb.href ? (
                                    <Link
                                        to={crumb.href}
                                        className="hover:text-foreground transition-colors"
                                    >
                                        {crumb.name}
                                    </Link>
                                ) : (
                                    <span className={index === breadcrumbs.length - 1 ? "text-foreground font-medium" : ""}>
                                        {crumb.name}
                                    </span>
                                )}
                            </div>
                        ))}
                    </nav>
                )}
            </div>
            {action && (
                <div className="flex-shrink-0">
                    {action}
                </div>
            )}
        </div>
    );
}
