import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Pencil, Eraser, Trash2, Undo, Redo, MousePointer2 } from 'lucide-react';
import { cn } from '../lib/utils';

export function SketchCanvas({ activeTool, onCanvasReady }) {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState('#000000');
    const [brushSize, setBrushSize] = useState(3);

    // Undo/Redo Stacks
    const [history, setHistory] = useState([]);
    const [historyStep, setHistoryStep] = useState(-1);

    // Position for shape dragging
    const [startPos, setStartPos] = useState({ x: 0, y: 0 });
    const [snapshot, setSnapshot] = useState(null); // Stores canvas state before shape draw

    // Initialize canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const resizeCanvas = () => {
            // Save content before resize
            const tempCanvas = document.createElement('canvas');
            const tempCtx = tempCanvas.getContext('2d');
            tempCanvas.width = canvas.width;
            tempCanvas.height = canvas.height;
            tempCtx.drawImage(canvas, 0, 0);

            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;

            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Restore content (naive, better to redraw from history but acceptable for now)
            ctx.drawImage(tempCanvas, 0, 0);

            if (history.length === 0) {
                saveState(canvas);
            }
        };

        resizeCanvas();
        // In a real app, debounce resize
        window.addEventListener('resize', resizeCanvas);

        if (onCanvasReady) {
            onCanvasReady(canvas);
        }

        return () => window.removeEventListener('resize', resizeCanvas);
    }, [onCanvasReady]);

    // Save state to history
    const saveState = (canvas = canvasRef.current) => {
        const dataUrl = canvas.toDataURL();
        const newHistory = history.slice(0, historyStep + 1);
        newHistory.push(dataUrl);
        setHistory(newHistory);
        setHistoryStep(newHistory.length - 1);
    };

    const undo = () => {
        if (historyStep > 0) {
            const newStep = historyStep - 1;
            restoreState(history[newStep]);
            setHistoryStep(newStep);
        }
    };

    const redo = () => {
        if (historyStep < history.length - 1) {
            const newStep = historyStep + 1;
            restoreState(history[newStep]);
            setHistoryStep(newStep);
        }
    };

    const restoreState = (dataUrl) => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = dataUrl;
        img.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
        };
    };

    const getCoordinates = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const startDrawing = (e) => {
        if (activeTool === 'select') return; // Selection mode not implemented for raster yet

        setIsDrawing(true);
        const { x, y } = getCoordinates(e);
        setStartPos({ x, y });

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Save snapshot for shape preview
        setSnapshot(ctx.getImageData(0, 0, canvas.width, canvas.height));

        if (activeTool === 'pen' || activeTool === 'eraser') {
            ctx.beginPath();
            ctx.moveTo(x, y);
        } else if (activeTool === 'text') {
            // Text handling on click
        }
    };

    const draw = (e) => {
        if (!isDrawing) return;
        const { x, y } = getCoordinates(e);
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        if (activeTool === 'pen' || activeTool === 'eraser') {
            ctx.lineTo(x, y);
            ctx.strokeStyle = activeTool === 'eraser' ? '#ffffff' : color;
            ctx.lineWidth = activeTool === 'eraser' ? 20 : brushSize;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke();
        } else if (['rect', 'circle', 'triangle', 'line', 'star'].includes(activeTool)) {
            // Restore valid snapshot
            if (snapshot) ctx.putImageData(snapshot, 0, 0);
            drawShape(ctx, activeTool, startPos.x, startPos.y, x, y);
        }
    };

    const stopDrawing = (e) => {
        if (!isDrawing) return;
        setIsDrawing(false);

        // For text, we handle it on mouse up (click) effectively
        if (activeTool === 'text') {
            const { x, y } = getCoordinates(e);
            const text = prompt("Enter text:", "Sample Text");
            if (text) {
                const ctx = canvasRef.current.getContext('2d');
                ctx.fillStyle = color;
                ctx.font = "20px sans-serif";
                ctx.fillText(text, x, y);
            }
        }

        // For stamps (Icons), if we want 'click to stamp' behavior, we can check dist
        if (['icon-home', 'icon-search', 'icon-user', 'icon-menu', 'icon-cart'].includes(activeTool)) {
            // Simple click stamp
            const { x, y } = getCoordinates(e);
            const ctx = canvasRef.current.getContext('2d');
            drawIcon(ctx, activeTool, x, y);
        }

        saveState(); // Commit to history
    };

    const drawShape = (ctx, type, x1, y1, x2, y2) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = brushSize;
        const w = x2 - x1;
        const h = y2 - y1;

        switch (type) {
            case 'rect':
                ctx.strokeRect(x1, y1, w, h);
                break;
            case 'circle':
                const radius = Math.sqrt(w * w + h * h);
                ctx.arc(x1, y1, radius, 0, 2 * Math.PI);
                ctx.stroke();
                break;
            case 'line':
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
                break;
            case 'triangle':
                ctx.moveTo(x1 + w / 2, y1);
                ctx.lineTo(x1, y2);
                ctx.lineTo(x2, y2);
                ctx.closePath();
                ctx.stroke();
                break;
            case 'star': // Simple 5-point star
                drawStar(ctx, x1 + w / 2, y1 + h / 2, 5, Math.abs(w) / 2, Math.abs(w) / 4);
                break;
        }
    };

    const drawStar = (ctx, cx, cy, spikes, outerRadius, innerRadius) => {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        let step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
        }
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.stroke();
    }

    const drawIcon = (ctx, icon, x, y) => {
        // Mock icon drawing (simply text for now, could be SVG paths ideally)
        ctx.font = "24px serif";
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        let char = "?";
        if (icon === 'icon-home') char = "🏠";
        if (icon === 'icon-search') char = "🔍";
        if (icon === 'icon-user') char = "👤";
        if (icon === 'icon-menu') char = "☰";
        if (icon === 'icon-cart') char = "🛒";
        ctx.fillText(char, x, y);
    }

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        saveState();
    };

    return (
        <div className="relative w-full h-full flex flex-col items-center">
            {/* Floating Toolbar for current canvas settings */}
            <div className="absolute top-4 bg-white/90 backdrop-blur shadow-lg border border-slate-200 rounded-full px-6 py-2 flex items-center gap-4 z-10">

                {/* Undo/Redo */}
                <div className="flex gap-2 border-r border-slate-200 pr-4">
                    <button
                        onClick={undo} disabled={historyStep <= 0}
                        className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-30"
                    >
                        <Undo className="w-5 h-5" />
                    </button>
                    <button
                        onClick={redo} disabled={historyStep >= history.length - 1}
                        className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-30"
                    >
                        <Redo className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase text-slate-400">
                        {activeTool === 'select' ? 'Pointer' : activeTool}
                    </span>
                </div>

                <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-8 h-8 rounded-full cursor-pointer border-0 p-0"
                    title="Color Picker"
                />

                <input
                    type="range"
                    min="1" max="20"
                    value={brushSize}
                    onChange={(e) => setBrushSize(parseInt(e.target.value))}
                    className="w-20"
                    title="Brush Size"
                />

                <button
                    onClick={clearCanvas}
                    className="p-2 rounded-full text-red-400 hover:text-red-500 hover:bg-red-50 transition-all ml-2"
                    title="Clear Canvas"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>

            {/* Canvas Area */}
            <div
                ref={containerRef}
                className={cn(
                    "flex-1 w-full relative bg-white rounded-3xl overflow-hidden shadow-inner border border-slate-200",
                    activeTool === 'select' ? "cursor-default" : "cursor-crosshair"
                )}
            >
                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                    className="w-full h-full touch-none"
                />
                <div className="absolute bottom-4 right-4 text-xs text-slate-300 select-none pointer-events-none font-bold tracking-widest uppercase">
                    Sketch Canvas
                </div>
            </div>
        </div>
    );
}
