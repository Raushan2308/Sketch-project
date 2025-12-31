import React, { useEffect, useRef, useState } from 'react';
import * as fabric from 'fabric'; // v6 import style or compatible v5

// Basic debounce utility
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

export const FabricCanvas = React.memo(function FabricCanvas({ onCanvasReady }) {
    const canvasEl = useRef(null);
    const containerRef = useRef(null);

    // Store the fabric canvas instance
    const fabricCanvas = useRef(null);

    useEffect(() => {
        if (!canvasEl.current || !containerRef.current) return;

        // Initialize Fabric Canvas
        // Using a wrapper around the canvas element
        const canvas = new fabric.Canvas(canvasEl.current, {
            height: containerRef.current.clientHeight - 64, // Subtract padding (p-8 = 32px * 2)
            width: containerRef.current.clientWidth - 64,   // Subtract padding
            backgroundColor: '#ffffff',
            selection: true,
        });

        fabricCanvas.current = canvas;

        // Handle Resize with debounce
        const handleResize = debounce(() => {
            if (!containerRef.current || !fabricCanvas.current) return;

            // Subtract padding (p-8 = 32px * 2 = 64px)
            const width = Math.max(containerRef.current.clientWidth - 64, 100);
            const height = Math.max(containerRef.current.clientHeight - 64, 100);

            if (fabricCanvas.current.width !== width || fabricCanvas.current.height !== height) {
                fabricCanvas.current.setDimensions({ width, height });
                fabricCanvas.current.renderAll();
            }
        }, 100);

        const resizeObserver = new ResizeObserver(handleResize);

        resizeObserver.observe(containerRef.current);

        // Initial notification
        if (onCanvasReady) {
            onCanvasReady(canvas);
        }

        return () => {
            canvas.dispose();
            resizeObserver.disconnect();
        };
    }, []); // Run once on mount

    return (
        <div ref={containerRef} className="w-full h-full relative bg-slate-200 flex items-center justify-center p-8 overflow-hidden">
            {/* Shadow wrapper for the "Paper" look */}
            <div className="shadow-2xl">
                <canvas ref={canvasEl} />
            </div>
        </div>
    );
});
