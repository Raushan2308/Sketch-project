import React, { useState } from 'react';
import { Code, Eye, Copy, Check } from 'lucide-react';
import { cn } from '../lib/utils';

export function CodePreview({ code }) {
    const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'code'
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 flex flex-col h-[800px]">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
                <div className="flex bg-slate-200/50 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('preview')}
                        className={cn(
                            "flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all",
                            activeTab === 'preview'
                                ? "bg-white text-indigo-600 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                        )}
                    >
                        <Eye className="w-4 h-4 mr-2" />
                        Live Preview
                    </button>
                    <button
                        onClick={() => setActiveTab('code')}
                        className={cn(
                            "flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all",
                            activeTab === 'code'
                                ? "bg-white text-indigo-600 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                        )}
                    >
                        <Code className="w-4 h-4 mr-2" />
                        HTML & CSS
                    </button>
                </div>

                <button
                    onClick={handleCopy}
                    className="flex items-center px-3 py-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors"
                >
                    {copied ? <Check className="w-4 h-4 mr-1 text-green-500" /> : <Copy className="w-4 h-4 mr-1" />}
                    {copied ? "Copied!" : "Copy Code"}
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden bg-slate-100 relative">
                {activeTab === 'preview' ? (
                    <iframe
                        title="Preview"
                        srcDoc={code}
                        className="w-full h-full border-0 bg-white"
                        sandbox="allow-scripts"
                    />
                ) : (
                    <div className="w-full h-full overflow-auto p-4 bg-slate-900 text-slate-50 font-mono text-sm leading-relaxed">
                        <pre className="whitespace-pre-wrap">{code}</pre>
                    </div>
                )}
            </div>
        </div>
    );
}
