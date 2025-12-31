import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

export function Hero() {
    return (
        <section className="pt-32 pb-16 px-4 text-center space-y-8 max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center p-2 px-4 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-4 animate-fade-in-up">
                <Sparkles className="w-4 h-4 mr-2" />
                <span>Powered by Advanced AI</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Turn your <span className="text-indigo-600">Napkin Sketches</span> into <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">Real Websites</span>.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Upload a photo of your wireframe, and our AI will instantly generate clean, responsive HTML & Tailwind CSS code. No coding required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-lg shadow-lg shadow-indigo-200 transition-all hover:scale-105 flex items-center">
                    Try it now
                    <ArrowDown className="ml-2 w-5 h-5" />
                </button>
                <button className="px-8 py-4 bg-white text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-xl font-semibold text-lg transition-all">
                    View Demo
                </button>
            </div>
        </section>
    );
}
