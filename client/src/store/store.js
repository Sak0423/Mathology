import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../lib/api'

export const useStore = create(
    persist(
        (set, get) => ({
            // Auth state
            user: null,
            token: null,

            // Progress state
            chapters: [],
            userProgress: {},
            overallProgress: null,
            streakData: null,

            // Topics state
            topics: [],

            // Tags state
            tags: [],

            // Notes state
            notes: [],
            currentNote: null,

            // Search state
            searchQuery: '',
            searchResults: null,

            // UI state
            isLoading: false,
            error: null,
            recentlyOpened: [],

            // Auth actions
            setAuth: (user, token) => set({ user, token }),

            logout: () => {
                set({
                    user: null,
                    token: null,
                    userProgress: {},
                    notes: [],
                    currentNote: null
                })
            },

            login: async (email, password) => {
                set({ isLoading: true, error: null })
                try {
                    const { data } = await api.post('/auth/login', { email, password })
                    set({ user: data.user, token: data.token, isLoading: false })
                    return data
                } catch (error) {
                    set({ error: error.response?.data?.error || 'Login failed', isLoading: false })
                    throw error
                }
            },

            register: async (email, username, password) => {
                set({ isLoading: true, error: null })
                try {
                    const { data } = await api.post('/auth/register', { email, username, password })
                    set({ user: data.user, token: data.token, isLoading: false })
                    return data
                } catch (error) {
                    set({ error: error.response?.data?.error || 'Registration failed', isLoading: false })
                    throw error
                }
            },

            // Chapters actions
            fetchChapters: async () => {
                set({ isLoading: true })
                try {
                    const { data } = await api.get('/jee/chapters')
                    set({ chapters: data.chapters, isLoading: false })
                } catch (error) {
                    set({ error: 'Failed to fetch chapters', isLoading: false })
                }
            },

            fetchProgress: async () => {
                const { token } = get()
                if (!token) return

                try {
                    const [progressRes, overallRes, streakRes] = await Promise.all([
                        api.get('/jee/progress/all'),
                        api.get('/jee/progress/overall'),
                        api.get('/jee/progress/streak')
                    ])

                    // Convert progress array to object for faster lookup
                    const progressMap = {}
                    progressRes.data.progress.forEach(p => {
                        const key = `${p.chapterId}-${p.subtopicId}`
                        progressMap[key] = p.status
                    })

                    set({
                        userProgress: progressMap,
                        overallProgress: overallRes.data,
                        streakData: streakRes.data
                    })
                } catch (error) {
                    console.error('Failed to fetch progress:', error)
                }
            },

            updateProgress: async (chapterId, subtopicId, status) => {
                const { token } = get()
                if (!token) return

                try {
                    await api.patch('/jee/progress/update', { chapterId, subtopicId, status })

                    set(state => ({
                        userProgress: {
                            ...state.userProgress,
                            [`${chapterId}-${subtopicId}`]: status
                        }
                    }))

                    // Refresh overall progress
                    get().fetchProgress()
                } catch (error) {
                    console.error('Failed to update progress:', error)
                }
            },

            addRecentlyOpened: (chapter) => {
                set(state => {
                    const filtered = state.recentlyOpened.filter(c => c.chapterId !== chapter.chapterId)
                    return {
                        recentlyOpened: [chapter, ...filtered].slice(0, 5)
                    }
                })
            },

            // Topics actions
            fetchTopics: async () => {
                try {
                    const { data } = await api.get('/topics')
                    set({ topics: data.topics })
                } catch (error) {
                    console.error('Failed to fetch topics:', error)
                }
            },

            // Tags actions
            fetchTags: async () => {
                try {
                    const { data } = await api.get('/tags')
                    set({ tags: data.tags })
                } catch (error) {
                    console.error('Failed to fetch tags:', error)
                }
            },

            filterByTags: async (tags) => {
                try {
                    const { data } = await api.post('/tags/filter', { tags })
                    return data
                } catch (error) {
                    console.error('Failed to filter:', error)
                    return null
                }
            },

            // Notes actions
            fetchNotes: async () => {
                const { token } = get()
                if (!token) return

                try {
                    const { data } = await api.get('/notes')
                    set({ notes: data.notes })
                } catch (error) {
                    console.error('Failed to fetch notes:', error)
                }
            },

            createNote: async (noteData) => {
                const { token } = get()
                if (!token) return

                try {
                    const { data } = await api.post('/notes/richtext', noteData)
                    set(state => ({ notes: [data.note, ...state.notes] }))
                    return data.note
                } catch (error) {
                    console.error('Failed to create note:', error)
                    throw error
                }
            },

            uploadPdf: async (formData) => {
                const { token } = get()
                if (!token) return

                try {
                    const { data } = await api.post('/notes/upload/pdf', formData, {
                        headers: { 'Content-Type': 'multipart/form-data' }
                    })
                    set(state => ({ notes: [data.note, ...state.notes] }))
                    return data.note
                } catch (error) {
                    console.error('Failed to upload PDF:', error)
                    throw error
                }
            },

            updateNote: async (id, updates) => {
                try {
                    const { data } = await api.patch(`/notes/${id}`, updates)
                    set(state => ({
                        notes: state.notes.map(n => n._id === id ? data.note : n),
                        currentNote: state.currentNote?._id === id ? data.note : state.currentNote
                    }))
                    return data.note
                } catch (error) {
                    console.error('Failed to update note:', error)
                    throw error
                }
            },

            deleteNote: async (id) => {
                try {
                    await api.delete(`/notes/${id}`)
                    set(state => ({
                        notes: state.notes.filter(n => n._id !== id),
                        currentNote: state.currentNote?._id === id ? null : state.currentNote
                    }))
                } catch (error) {
                    console.error('Failed to delete note:', error)
                    throw error
                }
            },

            setCurrentNote: (note) => set({ currentNote: note }),

            // Search actions
            search: async (query) => {
                if (!query.trim()) {
                    set({ searchResults: null })
                    return
                }

                try {
                    const { data } = await api.get(`/search?q=${encodeURIComponent(query)}`)
                    set({ searchResults: data })
                    return data
                } catch (error) {
                    console.error('Search failed:', error)
                    return null
                }
            },

            setSearchQuery: (query) => set({ searchQuery: query }),
            clearSearch: () => set({ searchQuery: '', searchResults: null }),

            // UI actions
            clearError: () => set({ error: null }),
        }),
        {
            name: 'mathology-storage',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                recentlyOpened: state.recentlyOpened,
            }),
        }
    )
)
