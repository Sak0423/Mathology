import { NavLink, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    BookOpen,
    Sparkles,
    Tag,
    FileText,
    LogOut,
    User
} from 'lucide-react'
import { useStore } from '../store/store'
import { cn } from '../lib/utils'

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/jee', icon: BookOpen, label: 'JEE Mathematics' },
    { path: '/topics', icon: Sparkles, label: 'Interesting Topics' },
    { path: '/tags', icon: Tag, label: 'Tags' },
    { path: '/notes', icon: FileText, label: 'Notes' },
]

export default function Sidebar() {
    const { user, token, logout } = useStore()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-background border-r border-border flex flex-col">
            {/* Logo */}
            <div className="p-6 border-b border-border">
                <h1 className="text-xl font-semibold tracking-tight">Mathology</h1>
                <p className="text-sm text-muted-foreground mt-1">JEE Mathematics Tracker</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => cn(
                            'sidebar-link',
                            isActive && 'active'
                        )}
                    >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* User section */}
            <div className="p-4 border-t border-border">
                {token ? (
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 px-3 py-2">
                            <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
                                <User className="h-4 w-4 text-accent" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{user?.username}</p>
                                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="sidebar-link w-full text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                            <LogOut className="h-5 w-5" />
                            Log out
                        </button>
                    </div>
                ) : (
                    <NavLink
                        to="/login"
                        className="btn btn-primary w-full h-10"
                    >
                        Sign in
                    </NavLink>
                )}
            </div>
        </aside>
    )
}
