import React, { useRef } from 'react';
import { Upload, ArrowRight, Loader2, Image as ImageIcon } from 'lucide-react';
import { cn } from '../lib/utils';
import { useDropzone } from 'react-dropzone';

export const BottomToolbar = React.memo(function BottomToolbar({ onFileSelect, onGenerate, isGenerating, hasContent, prompt, onPromptChange, className }) {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: (files) => {
            if (files?.length) onFileSelect(files[0]);
        },
        accept: { 'image/*': [] },
        maxFiles: 1,
        multiple: false
    });

    return (
        <div className={cn(
            "fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] transition-all z-20",
            className
        )}>
            <div className="container mx-auto max-w-5xl flex items-center justify-between gap-4">

                {/* Upload Mini-Zone */}
                <div
                    {...getRootProps()}
                    className={cn(
                        "flex-1 flex items-center gap-3 p-3 px-4 rounded-xl border-2 border-dashed cursor-pointer transition-all bg-slate-50",
                        isDragActive ? "border-indigo-500 bg-indigo-50" : "border-slate-300 hover:border-slate-400 hover:bg-slate-100"
                    )}
                >
                    <input {...getInputProps()} />
                    <div className="bg-white p-2 rounded-full shadow-sm">
                        <Upload className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-slate-700">Upload Sketch</span>
                        <span className="text-xs text-slate-400 hidden sm:inline">or drag & drop here</span>
                    </div>
                </div>

                {/* Text Prompt Input */}
                <div className="flex-[2] mx-4 relative group">
                    <textarea
                        value={prompt}
                        onChange={(e) => onPromptChange(e.target.value)}
                        placeholder="Add extra instructions (e.g., 'Make the background blue')"
                        className="w-full h-[52px] px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all placeholder:text-slate-400"
                    />
                </div>

                {/* Action Button */}
                <button
                    onClick={onGenerate}
                    disabled={!hasContent || isGenerating}
                    className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:text-slate-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2 min-w-[200px] justify-center"
                >
                    {isGenerating ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        <>
                            Generate Code
                            <ArrowRight className="w-5 h-5" />
                        </>
                    )}
                </button>

            </div>
        </div>
    );
});
