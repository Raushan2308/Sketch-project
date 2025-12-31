import React from 'react';
import { Trash2, Download, Palette, Layers } from 'lucide-react';

export const EditorToolbar = React.memo(function EditorToolbar({ selectedObject, onAction, onColorChange, onStrokeColorChange }) {
    if (!selectedObject) {
        return (
            <div className="h-14 border-b border-slate-200 bg-white flex items-center px-4 justify-between">
                <div className="text-sm text-slate-400 font-medium">No object selected</div>
                <button
                    onClick={() => onAction('download')}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                >
                    <Download className="w-4 h-4" />
                    Export
                </button>
            </div>
        );
    }

    // Determine standard color for object (fill or stroke)
    const currentColor = selectedObject.fill || '#000000';
    const currentStroke = selectedObject.stroke || '#000000';

    return (
        <div className="h-14 border-b border-slate-200 bg-white flex items-center px-4 justify-between animate-in slide-in-from-top-2 duration-200">

            <div className="flex items-center gap-4">
                {/* Color Picker */}
                <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
                    <div className="relative group cursor-pointer">
                        <div
                            className="w-8 h-8 rounded-full border border-slate-300 shadow-sm"
                            style={{ backgroundColor: typeof currentColor === 'string' ? currentColor : '#000' }}
                        />
                        <input
                            type="color"
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            onChange={(e) => onColorChange(e.target.value)}
                        />
                    </div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Fill</span>
                </div>

                {/* Stroke Color Picker */}
                <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
                    <div className="relative group cursor-pointer">
                        <div
                            className="w-8 h-8 rounded-full border border-slate-300 shadow-sm"
                            style={{ backgroundColor: typeof currentStroke === 'string' ? currentStroke : '#000000' }}
                        />
                        <input
                            type="color"
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            onChange={(e) => onStrokeColorChange(e.target.value)}
                        />
                    </div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Stroke</span>
                </div>

                <div className="text-sm font-medium text-slate-700">
                    {selectedObject.type}
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => onAction('delete')}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Object"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
                <div className="h-6 w-px bg-slate-200 mx-2" />
                <button
                    onClick={() => onAction('download')}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                >
                    <Download className="w-4 h-4" />
                    Export
                </button>
            </div>

        </div>
    );
});
