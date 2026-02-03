import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useStore } from '../store/store'
import { useEffect } from 'react'

export default function Layout() {
    const { token, fetchChapters, fetchProgress, fetchTopics, fetchTags, fetchNotes } = useStore()

    useEffect(() => {
        fetchChapters()
        fetchTopics()
        fetchTags()

        if (token) {
            fetchProgress()
            fetchNotes()
        }
    }, [token])

    return (
        <div className="flex min-h-screen bg-background">
            <Sidebar />
            <main className="flex-1 ml-64">
                <div className="min-h-screen">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
