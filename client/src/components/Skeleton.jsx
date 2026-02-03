import { cn } from '../lib/utils'

export function Skeleton({ className, ...props }) {
    return (
        <div
            className={cn('skeleton', className)}
            {...props}
        />
    )
}

export function CardSkeleton() {
    return (
        <div className="card p-6 space-y-4">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
        </div>
    )
}

export function ChapterSkeleton() {
    return (
        <div className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-4 w-16" />
            </div>
            <Skeleton className="h-2 w-full rounded-full" />
        </div>
    )
}

export function TopicSkeleton() {
    return (
        <div className="card p-6 space-y-4">
            <div className="flex items-start justify-between">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
            <div className="flex gap-2 pt-2">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
            </div>
        </div>
    )
}

export function NoteSkeleton() {
    return (
        <div className="flex items-center gap-3 p-3 border-b border-border">
            <Skeleton className="h-10 w-10 rounded" />
            <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/4" />
            </div>
        </div>
    )
}
