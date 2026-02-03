import { cn } from '../lib/utils'

export default function ProgressBar({
    value,
    max = 100,
    className,
    showLabel = false,
    size = 'default'
}) {
    const percentage = Math.min(Math.round((value / max) * 100), 100)

    const sizeClasses = {
        sm: 'h-1',
        default: 'h-2',
        lg: 'h-3'
    }

    return (
        <div className={cn('w-full', className)}>
            {showLabel && (
                <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="text-sm font-medium">{percentage}%</span>
                </div>
            )}
            <div className={cn('w-full bg-muted rounded-full overflow-hidden', sizeClasses[size])}>
                <div
                    className="h-full bg-accent progress-bar rounded-full"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    )
}
