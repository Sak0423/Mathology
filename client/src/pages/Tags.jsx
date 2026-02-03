import { useState, useEffect } from 'react'
import { BookOpen, Sparkles } from 'lucide-react'
import { useStore } from '../store/store'
import TagPill from '../components/TagPill'
import { Skeleton } from '../components/Skeleton'
import { cn, getDifficultyColor } from '../lib/utils'

export default function Tags() {
    const { tags, filterByTags } = useStore()
    const [selectedTags, setSelectedTags] = useState([])
    const [filterResults, setFilterResults] = useState(null)
    const [isFiltering, setIsFiltering] = useState(false)

    const toggleTag = (tagName) => {
        setSelectedTags(prev =>
            prev.includes(tagName)
                ? prev.filter(t => t !== tagName)
                : [...prev, tagName]
        )
    }

    useEffect(() => {
        const applyFilter = async () => {
            if (selectedTags.length === 0) {
                setFilterResults(null)
                return
            }

            setIsFiltering(true)
            const results = await filterByTags(selectedTags)
            setFilterResults(results)
            setIsFiltering(false)
        }

        applyFilter()
    }, [selectedTags])

    const clearSelection = () => {
        setSelectedTags([])
        setFilterResults(null)
    }

    return (
        <div className="page-container">
            {/* Header */}
            <div className="mb-6">
                <h1 className="page-title mb-1">Tags</h1>
                <p className="text-muted-foreground">
                    Filter chapters and topics by tags
                </p>
            </div>

            {/* Tag Selection */}
            <div className="card p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-medium">Select Tags</h2>
                    {selectedTags.length > 0 && (
                        <button
                            onClick={clearSelection}
                            className="text-sm text-accent hover:underline"
                        >
                            Clear all
                        </button>
                    )}
                </div>

                <div className="flex gap-2 flex-wrap">
                    {tags.length === 0 ? (
                        <>
                            <Skeleton className="h-8 w-20 rounded-full" />
                            <Skeleton className="h-8 w-24 rounded-full" />
                            <Skeleton className="h-8 w-16 rounded-full" />
                            <Skeleton className="h-8 w-28 rounded-full" />
                        </>
                    ) : (
                        tags.map(tag => (
                            <TagPill
                                key={tag.name}
                                name={tag.name}
                                selected={selectedTags.includes(tag.name)}
                                onClick={() => toggleTag(tag.name)}
                            />
                        ))
                    )}
                </div>
            </div>

            {/* Results */}
            {selectedTags.length > 0 && (
                <div className="space-y-6">
                    {/* Applied Tags */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        Filtering by:
                        {selectedTags.map(tag => (
                            <span key={tag} className="badge badge-accent">
                                {tag}
                            </span>
                        ))}
                    </div>

                    {isFiltering ? (
                        <div className="text-center py-8 text-muted-foreground">
                            Loading results...
                        </div>
                    ) : filterResults ? (
                        <>
                            {/* Chapters */}
                            {filterResults.chapters.length > 0 && (
                                <div>
                                    <h3 className="section-title flex items-center gap-2">
                                        <BookOpen className="h-5 w-5" />
                                        Chapters ({filterResults.chapters.length})
                                    </h3>
                                    <div className="grid gap-3">
                                        {filterResults.chapters.map(chapter => (
                                            <div
                                                key={chapter.chapterId}
                                                className="card p-4 flex items-center gap-4"
                                            >
                                                <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                                                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                                                </div>
                                                <div>
                                                    <h4 className="font-medium">{chapter.name}</h4>
                                                    <p className="text-sm text-muted-foreground">
                                                        {chapter.category} - {chapter.subtopics.length} subtopics
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Topics */}
                            {filterResults.topics.length > 0 && (
                                <div>
                                    <h3 className="section-title flex items-center gap-2">
                                        <Sparkles className="h-5 w-5" />
                                        Topics ({filterResults.topics.length})
                                    </h3>
                                    <div className="grid gap-3">
                                        {filterResults.topics.map(topic => (
                                            <div
                                                key={topic._id}
                                                className="card p-4"
                                            >
                                                <div className="flex items-start justify-between mb-2">
                                                    <h4 className="font-medium">{topic.title}</h4>
                                                    <span className={cn(
                                                        'badge capitalize',
                                                        getDifficultyColor(topic.difficulty)
                                                    )}>
                                                        {topic.difficulty}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-muted-foreground mb-3">
                                                    {topic.description}
                                                </p>
                                                <div className="flex gap-1.5 flex-wrap">
                                                    {topic.tags.map(tag => (
                                                        <TagPill
                                                            key={tag}
                                                            name={tag}
                                                            size="sm"
                                                            selected={selectedTags.includes(tag)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* No Results */}
                            {filterResults.chapters.length === 0 && filterResults.topics.length === 0 && (
                                <div className="text-center py-12 text-muted-foreground">
                                    No results found for the selected tags
                                </div>
                            )}
                        </>
                    ) : null}
                </div>
            )}

            {/* No Selection State */}
            {selectedTags.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                    Select one or more tags to filter chapters and topics
                </div>
            )}
        </div>
    )
}
