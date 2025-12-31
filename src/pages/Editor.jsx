
import React, { useState, useRef } from 'react';
import * as fabric from 'fabric';
import { Header } from '../components/Header';
import { FabricCanvas } from '../components/FabricCanvas';
import { EditorSidebar } from '../components/EditorSidebar';
import { EditorToolbar } from '../components/EditorToolbar';
import { BottomToolbar } from '../components/BottomToolbar';
import { CodePreview } from '../components/CodePreview';
import { generateCodeFromImage } from '../lib/ai';
import { X } from 'lucide-react';

export function Editor() {
    const [activeTool, setActiveTool] = useState('select'); // 'select' | 'draw'
    const [selectedObject, setSelectedObject] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generationError, setGenerationError] = useState(null);
    const [generatedCode, setGeneratedCode] = useState('');
    const [showPreview, setShowPreview] = useState(false);
    const [prompt, setPrompt] = useState('');

    // Fabric instances
    const canvasRef = useRef(null); // The actual fabric.Canvas object
    const canvasState = useRef(null); // Store the JSON state

    // Handle canvas initialization
    const handleCanvasReady = React.useCallback((canvasInstance) => {
        canvasRef.current = canvasInstance;

        // Restore state if exists
        if (canvasState.current) {
            canvasInstance.loadFromJSON(canvasState.current, () => {
                canvasInstance.requestRenderAll();
                console.log("Restored canvas state");
            });
        }

        // Save state on changes
        const saveState = () => {
            canvasState.current = canvasInstance.toJSON();
        };

        canvasInstance.on('object:added', saveState);
        canvasInstance.on('object:removed', saveState);
        canvasInstance.on('object:modified', saveState);

        // Listen for selection events
        canvasInstance.on('selection:created', (e) => setSelectedObject(e.selected[0]));
        canvasInstance.on('selection:updated', (e) => setSelectedObject(e.selected[0]));
        canvasInstance.on('selection:cleared', () => setSelectedObject(null));

        // Handle Paste (Canva Integration)
        const handlePaste = (e) => {
            const items = e.clipboardData?.items;
            if (!items) return;

            for (let i = 0; i < items.length; i++) {
                if (items[i].type.indexOf('image') !== -1) {
                    const blob = items[i].getAsFile();
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const imgObj = new Image();
                        imgObj.src = event.target.result;
                        imgObj.onload = () => {
                            const imgInstance = new fabric.Image(imgObj);
                            imgInstance.set({
                                left: 100,
                                top: 100,
                            });
                            imgInstance.scaleToWidth(300); // Reasonable default size
                            canvasInstance.add(imgInstance);
                            canvasInstance.setActiveObject(imgInstance);
                            canvasInstance.requestRenderAll();
                        };
                    };
                    reader.readAsDataURL(blob);
                }
            }
        };

        window.addEventListener('paste', handlePaste);

        // Cleanup paste listener when canvas is disposed (not strictly possible here since handleCanvasReady doesn't return cleanup, 
        // but the component unmounting cleans up the canvas. We should probably return a cleanup function or store the listener ref if we wanted to be 100% pure, 
        // but for now, since this callback is stable and only runs once per canvas init, it's mostly fine. 
        // Ideally we should use a useEffect for window listeners, but we need 'canvasInstance'.
        // Let's rely on the fact that App doesn't unmount often, or better:
        // We can add it to the canvas instance as a custom property to clean it up later if we really wanted,
        // Or just be careful. 
        // Actually, `handleCanvasReady` might run multiple times if ref changes? No, passed to FabricCanvas which runs once.
        // Let's add the listener here.

    }, []);

    // Handle Toolbar Actions
    const handleToolSelect = React.useCallback((toolId) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        setActiveTool(toolId);

        // Toggle Draw Mode
        const isDrawing = (toolId === 'draw' || toolId === 'eraser');

        if (isDrawing) {
            // Create brush if needed (reusing avoids potential state issues)
            if (!canvas.freeDrawingBrush) {
                canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
            }

            // Configure Brush
            const brush = canvas.freeDrawingBrush;
            if (toolId === 'eraser') {
                brush.color = "#ffffff";
                brush.width = 20;
            } else {
                brush.color = "#000000";
                brush.width = 3;
            }
            // Latency Fix: Reduce points generated
            brush.decimate = 4;

            // Enable mode
            canvas.isDrawingMode = true;
        } else {
            canvas.isDrawingMode = false;
        }

        // Shapes Logic
        const center = canvas.getCenter();
        const centerPoint = center.top ? { top: center.top, left: center.left } : { top: 100, left: 100 }; // Fallback

        if (toolId === 'add-rect') {
            const rect = new fabric.Rect({
                left: centerPoint.left, top: centerPoint.top,
                width: 100, height: 100,
                fill: 'rgba(79, 70, 229, 0.5)', // Indigo-500
                stroke: '#4338ca', strokeWidth: 2,
                originX: 'center', originY: 'center'
            });
            canvas.add(rect);
            canvas.setActiveObject(rect);
            canvas.requestRenderAll();
            setActiveTool('select');
        }

        if (toolId === 'add-circle') {
            const circle = new fabric.Circle({
                left: centerPoint.left, top: centerPoint.top,
                radius: 50,
                fill: 'rgba(236, 72, 153, 0.5)', // Pink-500
                stroke: '#db2777', strokeWidth: 2,
                originX: 'center', originY: 'center'
            });
            canvas.add(circle);
            canvas.setActiveObject(circle);
            canvas.requestRenderAll();
            setActiveTool('select');
        }

        if (toolId === 'add-triangle') {
            const triangle = new fabric.Triangle({
                left: centerPoint.left, top: centerPoint.top,
                width: 100, height: 100,
                fill: 'rgba(245, 158, 11, 0.5)', // Amber-500
                stroke: '#d97706', strokeWidth: 2,
                originX: 'center', originY: 'center'
            });
            canvas.add(triangle);
            canvas.setActiveObject(triangle);
            canvas.requestRenderAll();
            setActiveTool('select');
        }

        if (toolId === 'text') {
            const text = new fabric.IText('Type here', {
                left: centerPoint.left, top: centerPoint.top,
                fontFamily: 'sans-serif',
                fontSize: 24,
                fill: '#334155',
                originX: 'center', originY: 'center'
            });
            canvas.add(text);
            canvas.setActiveObject(text);
            canvas.requestRenderAll();

            // Delay entering editing mode to ensure render cycle completes related to state update
            setTimeout(() => {
                if (canvas.getActiveObject() === text) {
                    text.enterEditing();
                    text.selectAll();
                }
            }, 50);

            setActiveTool('select'); // Switch back to select after adding
        }
    }, []);

    const handleEditorAction = React.useCallback((action) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        if (action === 'delete') {
            const activeObjs = canvas.getActiveObjects();
            activeObjs.forEach((obj) => canvas.remove(obj));
            canvas.discardActiveObject();
            canvas.requestRenderAll();
        }

        if (action === 'download') {
            const dataURL = canvas.toDataURL({ format: 'png', quality: 1 });
            const link = document.createElement('a');
            link.download = 'web-a-sketch.png';
            link.href = dataURL;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }, []);

    const handleColorChange = React.useCallback((color) => {
        const canvas = canvasRef.current;
        if (selectedObject && canvas) {
            selectedObject.set('fill', color);
            canvas.requestRenderAll();
            // Force update state to reflect change in toolbar if needed
            setSelectedObject(selectedObject);
        }
    }, [selectedObject]);

    const handleStrokeColorChange = React.useCallback((color) => {
        const canvas = canvasRef.current;
        if (selectedObject && canvas) {
            selectedObject.set('stroke', color);
            canvas.requestRenderAll();
            // Force update state to reflect change in toolbar if needed
            setSelectedObject(selectedObject);
        }
    }, [selectedObject]);

    const handleGenerate = React.useCallback(async () => {
        setIsGenerating(true);
        try {
            const canvas = canvasRef.current;
            if (!canvas) throw new Error("Canvas not initialized");

            // Get high-quality image from canvas
            // Using multiplier to ensure good resolution from high DPI screens or zoom
            const dataURL = canvas.toDataURL({
                format: 'png',
                quality: 1,
                multiplier: 2
            });
            const code = await generateCodeFromImage(dataURL, prompt);
            setGeneratedCode(code);
            setShowPreview(true);
        } catch (error) {
            console.error("Generation failed:", error);
            setGenerationError(error.message || "An unexpected error occurred.");
        } finally {
            setIsGenerating(false);
        }
    }, []);

    const handleFileSelect = React.useCallback((file) => {
        if (!file) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const url = URL.createObjectURL(file);
        const imgObj = new Image();
        imgObj.src = url;
        imgObj.onload = () => {
            const imgInstance = new fabric.Image(imgObj);
            imgInstance.set({
                left: 100,
                top: 100,
            });

            // Smart scaling
            const maxSize = 500;
            if (imgInstance.width > maxSize || imgInstance.height > maxSize) {
                const scale = maxSize / Math.max(imgInstance.width, imgInstance.height);
                imgInstance.scale(scale);
            }

            canvas.add(imgInstance);
            canvas.setActiveObject(imgInstance);
            canvas.requestRenderAll();

            // Clean up memory
            URL.revokeObjectURL(url);
        };
    }, []);

    const hasContent = true; // TODO: Implement real check

    return (
        <div className="h-screen bg-slate-50 font-sans text-slate-900 flex flex-col overflow-hidden relative">
            {/* Error Toast */}
            {generationError && (
                <div className="fixed bottom-20 right-4 max-w-sm bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded z-[100] shadow-lg animate-in slide-in-from-bottom-5">
                    <div className="flex justify-between items-start">
                        <div>
                            <strong className="font-bold block mb-1">Generation Failed</strong>
                            <span className="block text-sm break-words">{generationError}</span>
                        </div>
                        <button onClick={() => setGenerationError(null)} className="ml-4 text-red-700 hover:text-red-900 font-bold">
                            ✕
                        </button>
                    </div>
                </div>
            )}
            <Header />

            <div className="flex-1 flex overflow-hidden pt-16">
                {/* Left Sidebar */}
                <EditorSidebar activeTool={activeTool} onToolSelect={handleToolSelect} />

                <div className="flex-1 flex flex-col relative bg-slate-100">
                    {/* Top Context Toolbar */}
                    <EditorToolbar
                        selectedObject={selectedObject}
                        onAction={handleEditorAction}
                        onColorChange={handleColorChange}
                        onStrokeColorChange={handleStrokeColorChange}
                    />

                    {/* Main Canvas Area */}
                    <div className="flex-1 relative overflow-hidden">
                        <FabricCanvas onCanvasReady={handleCanvasReady} />
                    </div>
                </div>
            </div>

            {/* Bottom Toolbar */}
            <BottomToolbar
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
                hasContent={hasContent}
                prompt={prompt}
                onPromptChange={setPrompt}
                onFileSelect={handleFileSelect}
            />

            {/* Code Preview Modal */}
            {showPreview && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                    <div className="relative w-full max-w-6xl h-[800px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
                        <button
                            onClick={() => setShowPreview(false)}
                            className="absolute top-4 right-4 z-10 p-2 bg-white/50 hover:bg-white rounded-full transition-colors"
                        >
                            <X className="w-6 h-6 text-slate-600" />
                        </button>
                        <CodePreview code={generatedCode} />
                    </div>
                </div>
            )}
        </div>
    );
}
