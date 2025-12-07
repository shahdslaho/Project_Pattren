import React from 'react';
import { useDraggable } from "@dnd-kit/core";
import ButtonElement from './components/ButtonElement';
import TextElement from './components/TextElement';
import CardElement from './components/CardElement';
import ImageElement from './components/ImageElement';

function DraggableElement({ element, onSelect, onDelete }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: element.id });

  const commonStyle = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    position: "absolute",
    top: element.y,
    left: element.x,
    width: element.width,
    height: element.height,
  };

  const renderContent = () => {
    switch (element.type) {
      case "button":
        return <ButtonElement element={element} />;
      case "text":
        return <TextElement element={element} />;
      case "card":
        return <CardElement element={element} />;
      case "image":
        return <ImageElement element={element} />;
      default:
        return <div>{element.text}</div>;
    }
  };

  return (
    <>
      <div
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        className={`draggable ${element.selected ? "selected" : ""}`}
        style={commonStyle}
        onClick={(e) => { e.stopPropagation(); onSelect(element.id); }}
      >
        {renderContent()}
      </div>

      {element.selected && (
        <div
          className="delete-btn-wrap"
          style={{ top: element.y - 12, left: element.x + element.width - 12 }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(element.id); }}
            className="delete-btn"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}

export default DraggableElement;
