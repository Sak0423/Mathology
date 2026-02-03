import { cn } from '../lib/utils'

const statusConfig = {
    not_started: {
        label: 'Not Started',
        bgColor: 'bg-muted',
        textColor: 'text-muted-foreground',
        dotColor: 'bg-muted-foreground/50'
    },
    in_progress: {
        label: 'In Progress',
        bgColor: 'bg-warning/10',
        textColor: 'text-warning',
        dotColor: 'bg-warning'
    },
    completed: {
        label: 'Completed',
        bgColor: 'bg-success/10',
        textColor: 'text-success',
        dotColor: 'bg-success'
    }
}

const statusOrder = ['not_started', 'in_progress', 'completed']

export default function StatusToggle({ status = 'not_started', onChange, size = 'default' }) {
    const config = statusConfig[status]

    const handleClick = () => {
        const currentIndex = statusOrder.indexOf(status)
        const nextIndex = (currentIndex + 1) % statusOrder.length
        onChange?.(statusOrder[nextIndex])
    }

    const sizeClasses = {
        sm: 'text-xs px-2 py-0.5',
        default: 'text-xs px-2.5 py-1',
        lg: 'text-sm px-3 py-1.5'
    }

    return (
        <button
            onClick={handleClick}
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full font-medium transition-colors',
                'hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1',
                config.bgColor,
                config.textColor,
                sizeClasses[size]
            )}
        >
            <span className={cn('h-1.5 w-1.5 rounded-full', config.dotColor)} />
            {config.label}
        </button>
    )
}
