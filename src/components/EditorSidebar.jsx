import React, { useState } from 'react';
import {
    LayoutTemplate, Shapes, Type, Palette, Upload,
    PenTool, FolderOpen, Grid, Sparkles,
    MousePointer2, Eraser, Image as ImageIcon,
    Square, Circle, Triangle, Search, MoreHorizontal
} from 'lucide-react';
import { cn } from '../lib/utils';

export const EditorSidebar = React.memo(function EditorSidebar({ activeTool, onToolSelect }) {
    const [activeTab, setActiveTab] = useState('design');

    const tabs = [
        { id: 'design', icon: LayoutTemplate, label: 'Design' },
        { id: 'elements', icon: Shapes, label: 'Elements' },
        { id: 'text', icon: Type, label: 'Text' },
        { id: 'brand', icon: Palette, label: 'Brand' },
        { id: 'uploads', icon: Upload, label: 'Uploads' },
        { id: 'tools', icon: PenTool, label: 'Tools' },
        { id: 'projects', icon: FolderOpen, label: 'Projects' },
        { id: 'apps', icon: Grid, label: 'Apps' },
        { id: 'magic', icon: Sparkles, label: 'Magic Media' },
    ];

    return (
        <div className="flex h-full z-20 shadow-xl bg-white w-[392px] transition-all duration-300">
            {/* Navigation Rail */}
            <div className="w-[72px] bg-slate-900 flex flex-col items-center py-4 gap-1 overflow-y-auto shrink-0 h-full">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "flex flex-col items-center justify-center w-16 h-16 rounded-lg transition-all group shrink-0",
                            activeTab === tab.id
                                ? "bg-slate-800 text-white relative after:content-[''] after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2 after:w-1 after:h-8 after:bg-indigo-500 after:rounded-r-full"
                                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                        )}
                    >
                        <tab.icon className="w-6 h-6 mb-1.5" />
                        <span className="text-[10px] font-medium tracking-wide">{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* Content Panel */}
            <div className="flex-1 bg-white border-r border-slate-200 flex flex-col h-full overflow-hidden">
                {/* Search Header for all panels */}
                <div className="p-4 border-b border-slate-100 shrink-0">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            className="w-full bg-slate-100 text-slate-700 text-sm rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:capitalize"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">

                    {/* DESIGN TAB */}
                    {activeTab === 'design' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 mb-3 flex justify-between items-center">
                                    Templates <span className="text-indigo-600 text-xs font-normal cursor-pointer hover:underline">See all</span>
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="aspect-[3/4] bg-slate-100 rounded-lg hover:ring-2 hover:ring-indigo-500 cursor-pointer overflow-hidden group relative transition-all">
                                            <div className="absolute inset-0 bg-slate-200/50" />
                                            <div className="absolute inset-x-2 bottom-2 bg-white/90 backdrop-blur p-2 rounded text-[10px] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-200">
                                                Modern Template {i}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 mb-3">Styles</h3>
                                <div className="space-y-2">
                                    <div className="h-12 rounded-lg bg-gradient-to-r from-pink-100 to-violet-100 border border-slate-100 cursor-pointer hover:scale-[1.02] transition-transform flex items-center px-3" >
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 mr-2" />
                                        <span className="text-xs font-medium text-slate-600">Vibrant Pop</span>
                                    </div>
                                    <div className="h-12 rounded-lg bg-gradient-to-r from-cyan-100 to-blue-100 border border-slate-100 cursor-pointer hover:scale-[1.02] transition-transform flex items-center px-3" >
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 mr-2" />
                                        <span className="text-xs font-medium text-slate-600">Ocean Breeze</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ELEMENTS TAB - Shows Shapes */}
                    {activeTab === 'elements' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 mb-3">Shapes</h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { id: 'add-rect', icon: Square, label: 'Square' },
                                        { id: 'add-circle', icon: Circle, label: 'Circle' },
                                        { id: 'add-triangle', icon: Triangle, label: 'Triangle' },
                                    ].map(item => (
                                        <button
                                            key={item.id}
                                            onClick={() => onToolSelect(item.id)}
                                            className="aspect-square flex flex-col items-center justify-center bg-slate-50 rounded-xl hover:bg-slate-100 hover:text-indigo-600 transition-all text-slate-600 border border-transparent hover:border-indigo-100 shadow-sm hover:shadow"
                                        >
                                            <item.icon className="w-7 h-7 mb-1.5" />
                                            <span className="text-[10px] font-medium">{item.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-slate-900 mb-3 flex justify-between items-center">
                                    Featured Graphics <span className="text-indigo-600 text-xs font-normal cursor-pointer hover:underline">See all</span>
                                </h3>
                                <div className="grid grid-cols-3 gap-2">
                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                        <div key={i} className="aspect-square bg-slate-50 rounded-lg hover:bg-indigo-50 cursor-pointer flex items-center justify-center transition-colors">
                                            <div className="w-8 h-8 rounded-full bg-slate-200/50" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TEXT TAB */}
                    {activeTab === 'text' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <button
                                onClick={() => onToolSelect('text')}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold shadow-md shadow-indigo-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                <Type className="w-4 h-4" /> Add a text box
                            </button>

                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-slate-900">Default Styles</h3>
                                <button className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 rounded-lg group transition-colors border border-transparent hover:border-slate-200" onClick={() => onToolSelect('text')}>
                                    <span className="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 block mb-1">Add a heading</span>
                                </button>
                                <button className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 rounded-lg group transition-colors border border-transparent hover:border-slate-200" onClick={() => onToolSelect('text')}>
                                    <span className="text-lg font-semibold text-slate-700 group-hover:text-indigo-600 block mb-1">Add a subheading</span>
                                </button>
                                <button className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 rounded-lg group transition-colors border border-transparent hover:border-slate-200" onClick={() => onToolSelect('text')}>
                                    <span className="text-sm text-slate-600 group-hover:text-indigo-600 block">Add a little bit of body text</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* BRAND TAB */}
                    {activeTab === 'brand' && (
                        <div className="text-center py-10 animate-in fade-in duration-300">
                            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-500 ring-8 ring-indigo-50/50">
                                <Palette className="w-10 h-10" />
                            </div>
                            <h3 className="font-bold text-slate-900 mb-2 text-lg">Brand Kit</h3>
                            <p className="text-sm text-slate-500 mb-8 max-w-[200px] mx-auto leading-relaxed">Stay on brand with your logos, fonts, and colors.</p>
                            <button className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
                                Set up Brand Kit
                            </button>
                        </div>
                    )}

                    {/* UPLOADS TAB */}
                    {activeTab === 'uploads' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <button
                                onClick={() => onToolSelect('image')}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold shadow-md shadow-indigo-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                <Upload className="w-4 h-4" /> Upload files
                            </button>

                            <div className="flex gap-2 mb-4 border-b border-slate-100">
                                <button className="flex-1 py-2 text-xs font-medium text-slate-900 border-b-2 border-indigo-600">Images</button>
                                <button className="flex-1 py-2 text-xs font-medium text-slate-500 border-b-2 border-transparent hover:text-slate-700 hover:border-slate-200 transition-colors">Videos</button>
                                <button className="flex-1 py-2 text-xs font-medium text-slate-500 border-b-2 border-transparent hover:text-slate-700 hover:border-slate-200 transition-colors">Audio</button>
                            </div>

                            <button onClick={() => onToolSelect('image')} className="w-full col-span-2 py-12 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-500 hover:bg-indigo-50/30 transition-all cursor-pointer group">
                                <div className="w-12 h-12 rounded-full bg-slate-50 group-hover:bg-indigo-100 flex items-center justify-center mb-3 transition-colors">
                                    <Upload className="w-6 h-6 opacity-50 group-hover:opacity-100" />
                                </div>
                                <span className="text-xs font-medium">Click to upload</span>
                            </button>
                        </div>
                    )}

                    {/* TOOLS TAB (DRAWING) - MOVED HERE */}
                    {activeTab === 'tools' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 mb-3">Drawing Tools</h3>
                                <div className="grid grid-cols-3 gap-3">
                                    <button
                                        onClick={() => onToolSelect('select')}
                                        className={cn(
                                            "aspect-square flex flex-col items-center justify-center rounded-xl transition-all border shadow-sm",
                                            activeTool === 'select'
                                                ? "bg-indigo-50 text-indigo-600 border-indigo-200 ring-1 ring-indigo-500"
                                                : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md"
                                        )}
                                    >
                                        <MousePointer2 className="w-7 h-7 mb-1.5" />
                                        <span className="text-[10px] font-medium">Select</span>
                                    </button>
                                    <button
                                        onClick={() => onToolSelect('draw')}
                                        className={cn(
                                            "aspect-square flex flex-col items-center justify-center rounded-xl transition-all border shadow-sm",
                                            activeTool === 'draw'
                                                ? "bg-indigo-50 text-indigo-600 border-indigo-200 ring-1 ring-indigo-500"
                                                : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md"
                                        )}
                                    >
                                        <PenTool className="w-7 h-7 mb-1.5" />
                                        <span className="text-[10px] font-medium">Draw</span>
                                    </button>
                                    <button
                                        onClick={() => onToolSelect('eraser')}
                                        className={cn(
                                            "aspect-square flex flex-col items-center justify-center rounded-xl transition-all border shadow-sm",
                                            activeTool === 'eraser'
                                                ? "bg-indigo-50 text-indigo-600 border-indigo-200 ring-1 ring-indigo-500"
                                                : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md"
                                        )}
                                    >
                                        <Eraser className="w-7 h-7 mb-1.5" />
                                        <span className="text-[10px] font-medium">Eraser</span>
                                    </button>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-slate-900 mb-3">AI Enhancements</h3>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:shadow-md cursor-pointer group transition-all">
                                        <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center shadow-inner text-indigo-500">
                                            <Sparkles className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold text-slate-700 group-hover:text-indigo-700">Magic Eraser</div>
                                            <div className="text-[10px] text-slate-500">Remove objects instantly</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PROJECTS TAB */}
                    {activeTab === 'projects' && (
                        <div className="space-y-4 animate-in fade-in duration-300">
                            <h3 className="text-sm font-bold text-slate-900">Recent Designs</h3>
                            <div className="space-y-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-slate-100">
                                        <div className="w-16 h-10 bg-slate-200 rounded-md border border-slate-300 shadow-sm" />
                                        <div>
                                            <div className="text-xs font-bold text-slate-700">Untitled Design {i}</div>
                                            <div className="text-[10px] text-slate-500">Edited 2 hours ago</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="pt-4 border-t border-slate-100 mt-4">
                                <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl cursor-pointer text-slate-600 transition-colors">
                                    <FolderOpen className="w-5 h-5 text-indigo-500" />
                                    <span className="text-sm font-medium">View All Projects</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* APPS TAB */}
                    {activeTab === 'apps' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <h3 className="text-sm font-bold text-slate-900">Discover Apps</h3>
                            <div className="grid grid-cols-3 gap-2">
                                {['QR Code', 'G Drive', 'Maps', 'Emoji', 'Giphy', 'Charts'].map(app => (
                                    <div key={app} className="aspect-square bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-md cursor-pointer flex flex-col items-center justify-center text-slate-600 hover:text-indigo-600 gap-1 transition-all group">
                                        <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center mb-1 group-hover:bg-indigo-50 transition-colors">
                                            <div className="w-6 h-6 bg-slate-300 rounded-sm" />
                                        </div>
                                        <span className="text-[10px] font-medium">{app}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* MAGIC MEDIA TAB */}
                    {activeTab === 'magic' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <div className="p-5 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl text-white text-center shadow-lg shadow-indigo-200 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <Sparkles className="w-24 h-24 rotate-12" />
                                </div>
                                <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-90 relative z-10" />
                                <h3 className="font-bold text-sm mb-1 relative z-10">Magic Media</h3>
                                <p className="text-[10px] opacity-90 mb-4 max-w-[200px] mx-auto relative z-10">Turn your words into images and videos with AI.</p>
                                <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold backdrop-blur-sm transition-all relative z-10 border border-white/10">
                                    Try it now
                                </button>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-slate-900 mb-3">Text to Image</h3>
                                <textarea
                                    className="w-full h-24 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none transition-shadow"
                                    placeholder="Describe the image you want to generate..."
                                />
                                <button className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-200 active:scale-[0.98]">
                                    Generate Image
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-3 border-t border-slate-100 flex justify-center shrink-0">
                    <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
});
