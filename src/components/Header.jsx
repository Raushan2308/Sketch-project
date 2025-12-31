
import React from 'react';
import { Pencil, Github, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Header() {
    const { logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <header className="border-b border-slate-200 bg-white/50 backdrop-blur-sm fixed top-0 w-full z-10 transition-all">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-600">
                    <Pencil className="w-6 h-6" />
                    <span className="font-bold text-xl tracking-tight text-slate-900">Web-a-Sketch</span>
                </div>

                <nav className="flex items-center gap-4">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Sign Out"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                    </button>
                    <div className="h-6 w-px bg-slate-200 mx-2"></div>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
                    >
                        <Github className="w-5 h-5" />
                    </a>
                </nav>
            </div>
        </header>
    );
}

