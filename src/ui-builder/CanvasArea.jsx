import React, { useState, useEffect } from 'react';
import { DndContext, useDroppable } from "@dnd-kit/core";
import DraggableElement from './DraggableElement';

function CanvasArea({ elementsSlice, selectedSlice, onDelete, onSelect }) {
  const { setNodeRef } = useDroppable({ id: "canvas" });
  const [guides, setGuides] = useState({ v: null, h: null });
  const [canvasSize, setCanvasSize] = useState({ width: window.innerWidth * 0.8, height: window.innerHeight * 0.8 });

  useEffect(() => {
    const updateSize = () => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      if (screenWidth <= 768) setCanvasSize({ width: screenWidth - 60, height: 500 });
      else if (screenWidth <= 1200) setCanvasSize({ width: screenWidth * 0.5, height: screenHeight * 0.75 });
      else setCanvasSize({ width: screenWidth * 0.7, height: screenHeight * 0.85 });
      
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const snap = (val) => Math.round(val / 20) * 20;

  const handleDragMove = (event) => {
    const id = event.active.id;
    const element = elementsSlice.value.find((e) => e.id === id);
    if (!element) return;
    const x = (element.x || 0) + event.delta.x;
    const y = (element.y || 0) + event.delta.y;
    const centerX = canvasSize.width / 2;
    const centerY = canvasSize.height / 2;
    const elementCenterX = x + element.width / 2;
    const elementCenterY = y + element.height / 2;
    const vGuide = Math.abs(elementCenterX - centerX) < 10 ? centerX : null;
    const hGuide = Math.abs(elementCenterY - centerY) < 10 ? centerY : null;
    setGuides({ v: vGuide, h: hGuide });
  };

  const handleDrop = (event) => {
    const { x, y } = event.delta;
    const id = event.active.id;
    setGuides({ v: null, h: null });
    elementsSlice.set(
      elementsSlice.value.map(el => el.id === id ? {
        ...el,
        x: snap(Math.min(Math.max(0, (el.x || 0) + x), canvasSize.width - el.width)),
        y: snap(Math.min(Math.max(0, (el.y || 0) + y), canvasSize.height - el.height))
      } : el)
    );
  };

return (
  <DndContext onDragMove={handleDragMove} onDragEnd={handleDrop}>
    <div
      ref={setNodeRef}
      className="canvas"
      style={{ width: `${canvasSize.width}px`, height: `${canvasSize.height}px` }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          selectedSlice.set(null);
          elementsSlice.set(
            elementsSlice.value.map(el => ({ ...el, selected: false }))
          );
        }
      }}
    >
      {guides.v && <div className="guide-v" style={{ left: guides.v }} />}
      {guides.h && <div className="guide-h" style={{ top: guides.h }} />}
      {elementsSlice.value.map(el => (
        <DraggableElement
          key={el.id}
          element={el}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      ))}
    </div>
  </DndContext>
);

}

export default CanvasArea;
