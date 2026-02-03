import { useState, useMemo } from 'react'
import { ChevronDown, ChevronRight, BookOpen } from 'lucide-react'
import { useStore } from '../store/store'
import ProgressBar from '../components/ProgressBar'
import StatusToggle from '../components/StatusToggle'
import Heatmap from '../components/Heatmap'
import { ChapterSkeleton } from '../components/Skeleton'
import { cn } from '../lib/utils'

export default function JEEProgress() {
    const {
        chapters,
        userProgress,
        overallProgress,
        streakData,
        updateProgress,
        addRecentlyOpened,
        token
    } = useStore()

    const [expandedChapters, setExpandedChapters] = useState({})
    const [selectedCategory, setSelectedCategory] = useState('all')

    // Group chapters by category
    const categorizedChapters = useMemo(() => {
        const categories = {}
        chapters.forEach(chapter => {
            if (!categories[chapter.category]) {
                categories[chapter.category] = []
            }
            categories[chapter.category].push(chapter)
        })
        return categories
    }, [chapters])

    const categoryList = ['all', ...Object.keys(categorizedChapters)]

    const filteredChapters = useMemo(() => {
        if (selectedCategory === 'all') return chapters
        return chapters.filter(c => c.category === selectedCategory)
    }, [chapters, selectedCategory])

    const toggleChapter = (chapterId, chapter) => {
        setExpandedChapters(prev => ({
            ...prev,
            [chapterId]: !prev[chapterId]
        }))
        addRecentlyOpened(chapter)
    }

    const getSubtopicStatus = (chapterId, subtopicId) => {
        return userProgress[`${chapterId}-${subtopicId}`] || 'not_started'
    }

    const getChapterProgress = (chapter) => {
        if (!overallProgress?.chapters?.[chapter.chapterId]) {
            return { completed: 0, total: chapter.subtopics.length, percentage: 0 }
        }
        return overallProgress.chapters[chapter.chapterId]
    }

    const handleStatusChange = (chapterId, subtopicId, status) => {
        if (!token) {
            alert('Please sign in to track progress')
            return
        }
        updateProgress(chapterId, subtopicId, status)
    }

    return (
        <div className="page-container">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h1 className="page-title mb-1">JEE Mathematics</h1>
                    <p className="text-muted-foreground">
                        Complete syllabus with {chapters.length} chapters and progress tracking
                    </p>
                </div>
                {overallProgress && (
                    <div className="text-right">
                        <p className="text-3xl font-semibold">{overallProgress.overall.percentage}%</p>
                        <p className="text-sm text-muted-foreground">Overall completion</p>
                    </div>
                )}
            </div>

            {/* Overall Progress Bar */}
            <div className="card p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-medium">Overall Progress</h2>
                    <span className="text-sm text-muted-foreground">
                        {overallProgress?.overall?.completed || 0} / {overallProgress?.overall?.total || 0} subtopics
                    </span>
                </div>
                <ProgressBar
                    value={overallProgress?.overall?.percentage || 0}
                    max={100}
                    size="lg"
                />
                <div className="flex gap-4 mt-4 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-success" />
                        <span>Completed: {overallProgress?.overall?.completed || 0}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-warning" />
                        <span>In Progress: {overallProgress?.overall?.inProgress || 0}</span>
                    </div>
                </div>
            </div>

            {/* Activity Heatmap */}
            {token && (
                <div className="card p-6 mb-6">
                    <h2 className="font-medium mb-4">Study Activity</h2>
                    <Heatmap activityData={streakData?.activityByDate || {}} />
                </div>
            )}

            {/* Category Filter */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {categoryList.map(category => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={cn(
                            'px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                            selectedCategory === category
                                ? 'bg-foreground text-background'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        )}
                    >
                        {category === 'all' ? 'All Categories' : category}
                    </button>
                ))}
            </div>

            {/* Chapters List */}
            <div className="space-y-4">
                {filteredChapters.length === 0 ? (
                    <>
                        <ChapterSkeleton />
                        <ChapterSkeleton />
                        <ChapterSkeleton />
                    </>
                ) : (
                    filteredChapters.map(chapter => {
                        const isExpanded = expandedChapters[chapter.chapterId]
                        const progress = getChapterProgress(chapter)

                        return (
                            <div
                                key={chapter.chapterId}
                                className="card overflow-hidden"
                            >
                                {/* Chapter Header */}
                                <button
                                    onClick={() => toggleChapter(chapter.chapterId, chapter)}
                                    className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors text-left"
                                >
                                    <div className={cn(
                                        'h-10 w-10 rounded-lg flex items-center justify-center',
                                        progress.percentage === 100 ? 'bg-success/10' : 'bg-muted'
                                    )}>
                                        <BookOpen className={cn(
                                            'h-5 w-5',
                                            progress.percentage === 100 ? 'text-success' : 'text-muted-foreground'
                                        )} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-medium truncate">{chapter.name}</h3>
                                            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                                                {chapter.category}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 mt-1">
                                            <ProgressBar
                                                value={progress.percentage}
                                                max={100}
                                                size="sm"
                                                className="flex-1 max-w-xs"
                                            />
                                            <span className="text-xs text-muted-foreground">
                                                {progress.completed}/{progress.total}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="text-lg font-semibold">{progress.percentage}%</span>
                                        {isExpanded ? (
                                            <ChevronDown className="h-5 w-5 text-muted-foreground" />
                                        ) : (
                                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                                        )}
                                    </div>
                                </button>

                                {/* Subtopics */}
                                {isExpanded && (
                                    <div className="border-t border-border bg-muted/30">
                                        {chapter.subtopics.map((subtopic, index) => {
                                            const status = getSubtopicStatus(chapter.chapterId, subtopic.subtopicId)

                                            return (
                                                <div
                                                    key={subtopic.subtopicId}
                                                    className={cn(
                                                        'flex items-center justify-between px-6 py-3',
                                                        index !== chapter.subtopics.length - 1 && 'border-b border-border/50'
                                                    )}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-xs text-muted-foreground w-6">
                                                            {index + 1}.
                                                        </span>
                                                        <span className="text-sm">{subtopic.name}</span>
                                                    </div>
                                                    <StatusToggle
                                                        status={status}
                                                        onChange={(newStatus) => handleStatusChange(
                                                            chapter.chapterId,
                                                            subtopic.subtopicId,
                                                            newStatus
                                                        )}
                                                    />
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        )
                    })
                )}
            </div>
        </div>
    )
}
