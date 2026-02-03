import { cn } from '../lib/utils'

export default function TagPill({
    name,
    selected = false,
    onClick,
    size = 'default',
    className
}) {
    const sizeClasses = {
        sm: 'text-xs px-2 py-0.5',
        default: 'text-xs px-2.5 py-1',
        lg: 'text-sm px-3 py-1.5'
    }

    return (
        <button
            onClick={onClick}
            className={cn(
                'inline-flex items-center rounded-full font-medium transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1',
                selected
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground',
                sizeClasses[size],
                className
            )}
        >
            {name}
        </button>
    )
}
