import { Link } from 'react-router-dom'
import {
    BookOpen,
    Sparkles,
    Target,
    TrendingUp,
    ChevronRight,
    Flame
} from 'lucide-react'
import { useStore } from '../store/store'
import SearchBar from '../components/SearchBar'
import ProgressBar from '../components/ProgressBar'
import Heatmap from '../components/Heatmap'
import { Skeleton } from '../components/Skeleton'

export default function Dashboard() {
    const {
        user,
        token,
        chapters,
        overallProgress,
        streakData,
        topics,
        recentlyOpened
    } = useStore()

    const suggestedTopics = topics.slice(0, 3)
    const todaysTasks = [
        'Review Complex Numbers notes',
        'Complete 5 problems from Calculus',
        'Read about Euler\'s Identity'
    ]

    return (
        <div className="page-container">
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h1 className="page-title mb-1">
                        {token ? `Welcome back, ${user?.username}` : 'Welcome to Mathology'}
                    </h1>
                    <p className="text-muted-foreground">
                        {token
                            ? 'Track your JEE Mathematics progress'
                            : 'Sign in to track your progress and manage notes'}
                    </p>
                </div>
                {streakData && streakData.currentStreak > 0 && (
                    <div className="flex items-center gap-2 bg-warning/10 text-warning px-4 py-2 rounded-lg">
                        <Flame className="h-5 w-5" />
                        <span className="font-semibold">{streakData.currentStreak} day streak</span>
                    </div>
                )}
            </div>

            {/* Search */}
            <SearchBar className="mb-8 max-w-xl" />

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Overall Progress */}
                <div className="card p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <Target className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Overall Progress</p>
                            <p className="text-2xl font-semibold">
                                {overallProgress?.overall?.percentage || 0}%
                            </p>
                        </div>
                    </div>
                    <ProgressBar
                        value={overallProgress?.overall?.percentage || 0}
                        max={100}
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                        {overallProgress?.overall?.completed || 0} of {overallProgress?.overall?.total || 0} subtopics completed
                    </p>
                </div>

                {/* Chapters */}
                <div className="card p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-success" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">JEE Chapters</p>
                            <p className="text-2xl font-semibold">{chapters.length}</p>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Full JEE Mathematics syllabus with all subtopics
                    </p>
                    <Link
                        to="/jee"
                        className="inline-flex items-center gap-1 text-sm text-accent mt-3 hover:underline"
                    >
                        View all chapters <ChevronRight className="h-4 w-4" />
                    </Link>
                </div>

                {/* Interesting Topics */}
                <div className="card p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                            <Sparkles className="h-5 w-5 text-warning" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Interesting Topics</p>
                            <p className="text-2xl font-semibold">{topics.length}</p>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Explore fascinating math concepts beyond JEE
                    </p>
                    <Link
                        to="/topics"
                        className="inline-flex items-center gap-1 text-sm text-accent mt-3 hover:underline"
                    >
                        Explore topics <ChevronRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Activity Heatmap */}
                <div className="lg:col-span-2 card p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="h-5 w-5 text-muted-foreground" />
                        <h2 className="section-title mb-0">Activity</h2>
                    </div>
                    {token ? (
                        <Heatmap activityData={streakData?.activityByDate || {}} />
                    ) : (
                        <div className="h-32 flex items-center justify-center text-muted-foreground">
                            Sign in to track your activity
                        </div>
                    )}
                </div>

                {/* Today's Tasks */}
                <div className="card p-6">
                    <h2 className="section-title">Today's Tasks</h2>
                    <div className="space-y-3">
                        {todaysTasks.map((task, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                            >
                                <div className="h-5 w-5 rounded border-2 border-muted-foreground/30 mt-0.5" />
                                <span className="text-sm">{task}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recently Opened & Suggested Topics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {/* Recently Opened */}
                <div className="card p-6">
                    <h2 className="section-title">Recently Opened</h2>
                    {recentlyOpened.length > 0 ? (
                        <div className="space-y-2">
                            {recentlyOpened.map((chapter) => (
                                <Link
                                    key={chapter.chapterId}
                                    to="/jee"
                                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                                >
                                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm font-medium">{chapter.name}</p>
                                        <p className="text-xs text-muted-foreground">{chapter.category}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            No chapters opened yet. Start exploring the JEE syllabus!
                        </p>
                    )}
                </div>

                {/* Suggested Topics */}
                <div className="card p-6">
                    <h2 className="section-title">Suggested Topics</h2>
                    <div className="space-y-2">
                        {suggestedTopics.map((topic) => (
                            <Link
                                key={topic._id}
                                to="/topics"
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                            >
                                <Sparkles className="h-4 w-4 text-warning" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">{topic.title}</p>
                                    <p className="text-xs text-muted-foreground capitalize">{topic.difficulty}</p>
                                </div>
                                <span className="text-xs text-muted-foreground">{topic.readTime} min</span>
                            </Link>
                        ))}
                    </div>
                    {suggestedTopics.length === 0 && (
                        <Skeleton className="h-20 w-full" />
                    )}
                </div>
            </div>
        </div>
    )
}
