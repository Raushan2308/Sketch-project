import React from 'react';
import {
    Square, Circle, Triangle, Minus, Type,
    MousePointer2, Star, Heart, Cloud,
    Home, Search, User, Menu, ShoppingCart
} from 'lucide-react';
import { cn } from '../lib/utils';

export function DesignSidebar({ activeTool, onToolSelect }) {

    const sections = [
        {
            title: "Tools",
            items: [
                { id: 'select', icon: MousePointer2, label: 'Select' },
                { id: 'text', icon: Type, label: 'Text' },
            ]
        },
        {
            title: "Shapes",
            items: [
                { id: 'rect', icon: Square, label: 'Rectangle' },
                { id: 'circle', icon: Circle, label: 'Circle' },
                { id: 'triangle', icon: Triangle, label: 'Triangle' },
                { id: 'line', icon: Minus, label: 'Line' },
                { id: 'star', icon: Star, label: 'Star' },
            ]
        },
        {
            title: "Icons",
            items: [ // These act as "Stamps"
                { id: 'icon-home', icon: Home, label: 'Home' },
                { id: 'icon-search', icon: Search, label: 'Search' },
                { id: 'icon-user', icon: User, label: 'User' },
                { id: 'icon-menu', icon: Menu, label: 'Menu' },
                { id: 'icon-cart', icon: ShoppingCart, label: 'Cart' },
            ]
        }
    ];

    return (
        <div className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col h-[calc(100vh-64px)] overflow-y-auto pt-4 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] z-10">
            <div className="px-4 mb-6">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:block">Design Library</h2>
            </div>

            <div className="flex-1 space-y-8 px-2 md:px-4 pb-20">
                {sections.map((section) => (
                    <div key={section.title}>
                        <h3 className="text-xs font-semibold text-slate-500 mb-3 px-2 hidden md:block">{section.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                            {section.items.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => onToolSelect(item.id)}
                                    className={cn(
                                        "flex flex-col items-center justify-center p-2 rounded-xl transition-all aspect-square group relative",
                                        activeTool === item.id
                                            ? "bg-indigo-50 text-indigo-600 ring-2 ring-indigo-500 ring-offset-1"
                                            : "hover:bg-slate-50 text-slate-500 hover:text-slate-900"
                                    )}
                                    title={item.label}
                                >
                                    <item.icon className="w-6 h-6 mb-1" />
                                    <span className="text-[10px] font-medium hidden md:block truncate w-full text-center">
                                        {item.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
