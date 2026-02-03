import { useState } from 'react'
import { Clock, ChevronDown, ChevronUp } from 'lucide-react'
import { useStore } from '../store/store'
import TagPill from '../components/TagPill'
import { TopicSkeleton } from '../components/Skeleton'
import { cn, getDifficultyColor } from '../lib/utils'

export default function Topics() {
    const { topics } = useStore()
    const [expandedTopic, setExpandedTopic] = useState(null)
    const [difficultyFilter, setDifficultyFilter] = useState('all')

    const filteredTopics = topics.filter(topic =>
        difficultyFilter === 'all' || topic.difficulty === difficultyFilter
    )

    const toggleTopic = (topicId) => {
        setExpandedTopic(prev => prev === topicId ? null : topicId)
    }

    return (
        <div className="page-container">
            {/* Header */}
            <div className="mb-6">
                <h1 className="page-title mb-1">Interesting Topics</h1>
                <p className="text-muted-foreground">
                    Explore fascinating mathematical concepts that a JEE student can understand
                </p>
            </div>

            {/* Difficulty Filter */}
            <div className="flex gap-2 mb-6">
                {['all', 'easy', 'medium', 'advanced'].map(level => (
                    <button
                        key={level}
                        onClick={() => setDifficultyFilter(level)}
                        className={cn(
                            'px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors',
                            difficultyFilter === level
                                ? 'bg-foreground text-background'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        )}
                    >
                        {level === 'all' ? 'All Levels' : level}
                    </button>
                ))}
            </div>

            {/* Topics Grid */}
            <div className="space-y-4">
                {filteredTopics.length === 0 && topics.length === 0 ? (
                    <>
                        <TopicSkeleton />
                        <TopicSkeleton />
                        <TopicSkeleton />
                    </>
                ) : filteredTopics.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                        No topics found for this difficulty level
                    </div>
                ) : (
                    filteredTopics.map(topic => {
                        const isExpanded = expandedTopic === topic._id

                        return (
                            <div key={topic._id} className="card overflow-hidden">
                                {/* Topic Header */}
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-lg font-medium">{topic.title}</h3>
                                        <span className={cn(
                                            'badge capitalize',
                                            getDifficultyColor(topic.difficulty)
                                        )}>
                                            {topic.difficulty}
                                        </span>
                                    </div>

                                    <p className="text-muted-foreground text-sm mb-4">
                                        {topic.description}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                                <Clock className="h-4 w-4" />
                                                {topic.readTime} min read
                                            </div>
                                            <div className="flex gap-1.5 flex-wrap">
                                                {topic.tags.slice(0, 3).map(tag => (
                                                    <TagPill key={tag} name={tag} size="sm" />
                                                ))}
                                                {topic.tags.length > 3 && (
                                                    <span className="text-xs text-muted-foreground">
                                                        +{topic.tags.length - 3} more
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => toggleTopic(topic._id)}
                                            className="flex items-center gap-1 text-sm text-accent hover:underline"
                                        >
                                            {isExpanded ? (
                                                <>
                                                    Show less <ChevronUp className="h-4 w-4" />
                                                </>
                                            ) : (
                                                <>
                                                    Learn more <ChevronDown className="h-4 w-4" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Expanded Content */}
                                {isExpanded && (
                                    <div className="border-t border-border bg-muted/30 p-6 space-y-4">
                                        <div>
                                            <h4 className="text-sm font-medium mb-2">Why is this interesting?</h4>
                                            <p className="text-sm text-muted-foreground">
                                                {topic.whyInteresting}
                                            </p>
                                        </div>

                                        {topic.prerequisites.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-medium mb-2">Prerequisites</h4>
                                                <div className="flex gap-2 flex-wrap">
                                                    {topic.prerequisites.map(prereq => (
                                                        <span
                                                            key={prereq}
                                                            className="text-xs bg-muted px-2 py-1 rounded"
                                                        >
                                                            {prereq}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div>
                                            <h4 className="text-sm font-medium mb-2">All Tags</h4>
                                            <div className="flex gap-2 flex-wrap">
                                                {topic.tags.map(tag => (
                                                    <TagPill key={tag} name={tag} size="sm" />
                                                ))}
                                            </div>
                                        </div>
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
