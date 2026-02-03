import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
    return twMerge(clsx(inputs))
}

export function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    })
}

export function formatRelativeDate(date) {
    const now = new Date()
    const d = new Date(date)
    const diff = now - d
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days === 0) return 'Today'
    if (days === 1) return 'Yesterday'
    if (days < 7) return `${days} days ago`
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`
    return formatDate(date)
}

export function getStatusColor(status) {
    switch (status) {
        case 'completed':
            return 'bg-success text-success-foreground'
        case 'in_progress':
            return 'bg-warning text-warning-foreground'
        default:
            return 'bg-muted text-muted-foreground'
    }
}

export function getDifficultyColor(difficulty) {
    switch (difficulty) {
        case 'easy':
            return 'bg-success/10 text-success'
        case 'medium':
            return 'bg-warning/10 text-warning'
        case 'advanced':
            return 'bg-destructive/10 text-destructive'
        default:
            return 'bg-muted text-muted-foreground'
    }
}
