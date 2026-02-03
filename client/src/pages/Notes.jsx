import { useState, useRef, useEffect } from 'react'
import {
    Plus,
    FileText,
    File,
    Trash2,
    Edit3,
    Upload,
    X,
    Save
} from 'lucide-react'
import { useStore } from '../store/store'
import { NoteSkeleton } from '../components/Skeleton'
import RichTextEditor from '../components/RichTextEditor'
import PdfViewer from '../components/PdfViewer'
import { cn, formatRelativeDate } from '../lib/utils'

export default function Notes() {
    const {
        notes,
        currentNote,
        token,
        createNote,
        uploadPdf,
        updateNote,
        deleteNote,
        setCurrentNote,
        fetchNotes
    } = useStore()

    const [isCreating, setIsCreating] = useState(false)
    const [newNoteTitle, setNewNoteTitle] = useState('')
    const [isUploading, setIsUploading] = useState(false)
    const [editingTitle, setEditingTitle] = useState(false)
    const [titleValue, setTitleValue] = useState('')
    const fileInputRef = useRef(null)

    useEffect(() => {
        if (token) {
            fetchNotes()
        }
    }, [token])

    const handleCreateNote = async () => {
        if (!newNoteTitle.trim()) return

        try {
            const note = await createNote({ title: newNoteTitle })
            setCurrentNote(note)
            setNewNoteTitle('')
            setIsCreating(false)
        } catch (error) {
            console.error('Failed to create note:', error)
        }
    }

    const handleFileUpload = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsUploading(true)
        try {
            const formData = new FormData()
            formData.append('pdf', file)
            formData.append('title', file.name.replace('.pdf', ''))

            const note = await uploadPdf(formData)
            setCurrentNote(note)
        } catch (error) {
            console.error('Failed to upload PDF:', error)
        } finally {
            setIsUploading(false)
            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }
        }
    }

    const handleDeleteNote = async (noteId) => {
        if (!confirm('Are you sure you want to delete this note?')) return

        try {
            await deleteNote(noteId)
        } catch (error) {
            console.error('Failed to delete note:', error)
        }
    }

    const handleSaveContent = async (content) => {
        if (!currentNote) return

        try {
            await updateNote(currentNote._id, { content })
        } catch (error) {
            console.error('Failed to save note:', error)
        }
    }

    const handleSaveTitle = async () => {
        if (!currentNote || !titleValue.trim()) return

        try {
            await updateNote(currentNote._id, { title: titleValue })
            setEditingTitle(false)
        } catch (error) {
            console.error('Failed to update title:', error)
        }
    }

    const startEditingTitle = () => {
        setTitleValue(currentNote?.title || '')
        setEditingTitle(true)
    }

    if (!token) {
        return (
            <div className="page-container">
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                    <h2 className="text-xl font-medium mb-2">Sign in to manage notes</h2>
                    <p className="text-muted-foreground">
                        Create and organize your study notes with PDF uploads and rich text editing
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="flex h-screen">
            {/* Notes List - Left Panel */}
            <div className="w-80 border-r border-border bg-muted/30 flex flex-col">
                <div className="p-4 border-b border-border">
                    <h1 className="text-lg font-semibold mb-4">Notes</h1>

                    {/* Actions */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsCreating(true)}
                            className="btn btn-primary flex-1 h-9 text-sm"
                        >
                            <Plus className="h-4 w-4 mr-1" />
                            New Note
                        </button>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading}
                            className="btn btn-secondary h-9 px-3"
                        >
                            <Upload className="h-4 w-4" />
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf"
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                    </div>

                    {/* New Note Input */}
                    {isCreating && (
                        <div className="mt-3 flex gap-2">
                            <input
                                type="text"
                                placeholder="Note title..."
                                value={newNoteTitle}
                                onChange={(e) => setNewNoteTitle(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleCreateNote()}
                                className="input flex-1 h-9 text-sm"
                                autoFocus
                            />
                            <button
                                onClick={handleCreateNote}
                                className="btn btn-accent h-9 px-3"
                            >
                                <Save className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => {
                                    setIsCreating(false)
                                    setNewNoteTitle('')
                                }}
                                className="btn btn-ghost h-9 px-3"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Notes List */}
                <div className="flex-1 overflow-y-auto">
                    {notes.length === 0 ? (
                        <div className="p-4 text-center text-muted-foreground text-sm">
                            No notes yet. Create your first note!
                        </div>
                    ) : (
                        notes.map(note => (
                            <button
                                key={note._id}
                                onClick={() => setCurrentNote(note)}
                                className={cn(
                                    'w-full flex items-start gap-3 p-3 border-b border-border/50 text-left transition-colors',
                                    currentNote?._id === note._id
                                        ? 'bg-muted'
                                        : 'hover:bg-muted/50'
                                )}
                            >
                                <div className={cn(
                                    'h-10 w-10 rounded flex items-center justify-center flex-shrink-0',
                                    note.type === 'pdf' ? 'bg-destructive/10' : 'bg-accent/10'
                                )}>
                                    {note.type === 'pdf' ? (
                                        <File className="h-5 w-5 text-destructive" />
                                    ) : (
                                        <FileText className="h-5 w-5 text-accent" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-sm truncate">{note.title}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatRelativeDate(note.updatedAt)}
                                    </p>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleDeleteNote(note._id)
                                    }}
                                    className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </button>
                        ))
                    )}
                </div>
            </div>

            {/* Note Content - Right Panel */}
            <div className="flex-1 flex flex-col bg-background">
                {currentNote ? (
                    <>
                        {/* Note Header */}
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <div className="flex items-center gap-3">
                                {editingTitle ? (
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={titleValue}
                                            onChange={(e) => setTitleValue(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSaveTitle()}
                                            className="input h-8 text-sm w-64"
                                            autoFocus
                                        />
                                        <button
                                            onClick={handleSaveTitle}
                                            className="btn btn-accent h-8 px-2"
                                        >
                                            <Save className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => setEditingTitle(false)}
                                            className="btn btn-ghost h-8 px-2"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="font-semibold">{currentNote.title}</h2>
                                        <button
                                            onClick={startEditingTitle}
                                            className="p-1 text-muted-foreground hover:text-foreground"
                                        >
                                            <Edit3 className="h-4 w-4" />
                                        </button>
                                    </>
                                )}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span className="capitalize">{currentNote.type}</span>
                                <span>-</span>
                                <span>{formatRelativeDate(currentNote.updatedAt)}</span>
                            </div>
                        </div>

                        {/* Note Content */}
                        <div className="flex-1 overflow-hidden">
                            {currentNote.type === 'pdf' ? (
                                <PdfViewer url={`http://localhost:5000${currentNote.pdfUrl}`} />
                            ) : (
                                <RichTextEditor
                                    content={currentNote.content}
                                    onSave={handleSaveContent}
                                />
                            )}
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
                        <FileText className="h-12 w-12 mb-4" />
                        <p>Select a note to view or edit</p>
                    </div>
                )}
            </div>
        </div>
    )
}
