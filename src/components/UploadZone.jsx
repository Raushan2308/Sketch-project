import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Image as ImageIcon, FileWarning } from 'lucide-react';
import { cn } from '../lib/utils';

export function UploadZone({ onFileAccepted, className }) {
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles?.length > 0) {
            onFileAccepted(acceptedFiles[0]);
        }
    }, [onFileAccepted]);

    const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp']
        },
        maxFiles: 1,
        multiple: false
    });

    return (
        <div
            {...getRootProps()}
            className={cn(
                "w-full h-80 border-3 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ease-in-out bg-white",
                isDragActive ? "border-indigo-500 bg-indigo-50/50 scale-[1.02]" : "border-slate-300 hover:border-slate-400 hover:bg-slate-50",
                isDragReject && "border-red-500 bg-red-50",
                className
            )}
        >
            <input {...getInputProps()} />

            <div className={cn(
                "p-5 rounded-full mb-4 transition-colors",
                isDragActive ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-500Group"
            )}>
                {isDragReject ? (
                    <FileWarning className="w-10 h-10 text-red-500" />
                ) : isDragActive ? (
                    <UploadCloud className="w-10 h-10 text-indigo-600 animate-bounce" />
                ) : (
                    <ImageIcon className="w-10 h-10 text-slate-400" />
                )}
            </div>

            <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold text-slate-700">
                    {isDragActive ? "Drop it like it's hot!" : "Upload your sketch"}
                </h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                    {isDragReject
                        ? "Only image files are allowed"
                        : "Drag & drop an image here, or click to browse files"
                    }
                </p>
            </div>

            <div className="mt-6 text-xs text-slate-400 uppercase tracking-widest font-semibold">
                Supports JPG, PNG, WebP
            </div>
        </div>
    );
}
