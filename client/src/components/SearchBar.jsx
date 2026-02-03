import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, BookOpen, Sparkles, Tag, FileText } from 'lucide-react'
import { useStore } from '../store/store'
import { cn } from '../lib/utils'

export default function SearchBar({ className }) {
    const [query, setQuery] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const [results, setResults] = useState(null)
    const { search } = useStore()
    const navigate = useNavigate()
    const inputRef = useRef(null)
    const containerRef = useRef(null)

    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.trim()) {
                const data = await search(query)
                setResults(data)
            } else {
                setResults(null)
            }
        }, 300)

        return () => clearTimeout(timer)
    }, [query])

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleSelect = (type, item) => {
        setIsOpen(false)
        setQuery('')

        switch (type) {
            case 'chapter':
                navigate('/jee')
                break
            case 'topic':
                navigate('/topics')
                break
            case 'tag':
                navigate('/tags')
                break
            case 'note':
                navigate('/notes')
                break
        }
    }

    const getIcon = (type) => {
        switch (type) {
            case 'chapter': return BookOpen
            case 'topic': return Sparkles
            case 'tag': return Tag
            case 'note': return FileText
            default: return Search
        }
    }

    const hasResults = results && results.totalResults > 0

    return (
        <div ref={containerRef} className={cn('relative', className)}>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search chapters, topics, tags, notes..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsOpen(true)}
                    className="input pl-10 pr-10 w-full"
                />
                {query && (
                    <button
                        onClick={() => {
                            setQuery('')
                            setResults(null)
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            {isOpen && query && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
                    {!results ? (
                        <div className="p-4 text-center text-muted-foreground text-sm">
                            Searching...
                        </div>
                    ) : !hasResults ? (
                        <div className="p-4 text-center text-muted-foreground text-sm">
                            No results found for "{query}"
                        </div>
                    ) : (
                        <div className="py-2">
                            {results.results.chapters.length > 0 && (
                                <div>
                                    <div className="px-3 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Chapters
                                    </div>
                                    {results.results.chapters.map((item) => {
                                        const Icon = getIcon('chapter')
                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => handleSelect('chapter', item)}
                                                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted text-left"
                                            >
                                                <Icon className="h-4 w-4 text-muted-foreground" />
                                                <div>
                                                    <p className="text-sm font-medium">{item.name}</p>
                                                    <p className="text-xs text-muted-foreground">{item.category}</p>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            )}

                            {results.results.topics.length > 0 && (
                                <div>
                                    <div className="px-3 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Topics
                                    </div>
                                    {results.results.topics.map((item) => {
                                        const Icon = getIcon('topic')
                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => handleSelect('topic', item)}
                                                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted text-left"
                                            >
                                                <Icon className="h-4 w-4 text-muted-foreground" />
                                                <div>
                                                    <p className="text-sm font-medium">{item.title}</p>
                                                    <p className="text-xs text-muted-foreground capitalize">{item.difficulty}</p>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            )}

                            {results.results.tags.length > 0 && (
                                <div>
                                    <div className="px-3 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Tags
                                    </div>
                                    {results.results.tags.map((item) => {
                                        const Icon = getIcon('tag')
                                        return (
                                            <button
                                                key={item.name}
                                                onClick={() => handleSelect('tag', item)}
                                                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted text-left"
                                            >
                                                <Icon className="h-4 w-4 text-muted-foreground" />
                                                <p className="text-sm font-medium">{item.name}</p>
                                            </button>
                                        )
                                    })}
                                </div>
                            )}

                            {results.results.notes.length > 0 && (
                                <div>
                                    <div className="px-3 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Notes
                                    </div>
                                    {results.results.notes.map((item) => {
                                        const Icon = getIcon('note')
                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => handleSelect('note', item)}
                                                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted text-left"
                                            >
                                                <Icon className="h-4 w-4 text-muted-foreground" />
                                                <div>
                                                    <p className="text-sm font-medium">{item.title}</p>
                                                    <p className="text-xs text-muted-foreground capitalize">{item.noteType}</p>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
