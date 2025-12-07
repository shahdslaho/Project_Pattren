import '../styles/UIBuilder.css'
import { useState, useEffect } from "react";
import CanvasArea from "./CanvasArea";
import useUIBuilderSlices from "./useUIBuilderSlices";
import useUIActions from "./useUIActions";
import AddPanel from "./components/AddPanel";
import EditInspector from "./components/EditInspector";

/* ========= المكون الرئيسي ========= */
export default function UIBuilder() {
  // ===== slices كلها مجمعة في hook =====
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showSlices, setShowSlices] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // collect slices
  const {
    elementsSlice,
    selectedSlice,
    newTypeSlice,
    newColorSlice,
    newWidthSlice,
    newHeightSlice,
    newTextSlice,
    imageFileSlice,
    cardImageFileSlice,
    newCardDescSlice,
  } = useUIBuilderSlices();

  const { addElement, addCardWithoutImage, onSelect, onDelete, exportToFile } = useUIActions({
    elementsSlice,
    newTypeSlice,
    newColorSlice,
    newWidthSlice,
    newHeightSlice,
    newTextSlice,
    imageFileSlice,
    cardImageFileSlice,
    newCardDescSlice,
    selectedSlice,
  });

  // ===== واجهة المستخدم =====
  return (
    <div className={`uiBuilderWrapper ${isMobile ? "column" : "row"}`}>
      <div className="settingsPanel1">
        {selectedSlice.value != null ? (
          <EditInspector selectedSlice={selectedSlice} elementsSlice={elementsSlice} onDelete={onDelete} />
        ) : (
          <AddPanel
            newTypeSlice={newTypeSlice}
            imageFileSlice={imageFileSlice}
            cardImageFileSlice={cardImageFileSlice}
            newTextSlice={newTextSlice}
            newCardDescSlice={newCardDescSlice}
            newColorSlice={newColorSlice}
            newWidthSlice={newWidthSlice}
            newHeightSlice={newHeightSlice}
            addElement={addElement}
            exportToFile={exportToFile}
            showSlices={showSlices}
            setShowSlices={setShowSlices}
          />
        )}

        {showSlices && (
          <div className="slicesDebug">
            <h4>🛠 Slice Debug</h4>
            <pre>
              elementsSlice: {JSON.stringify(elementsSlice.value, null, 2)}
            </pre>
            <pre>
              selectedSlice: {JSON.stringify(selectedSlice.value, null, 2)}
            </pre>
            <pre>
              newTypeSlice: {JSON.stringify(newTypeSlice.value, null, 2)}
            </pre>
            <pre>
              newColorSlice: {JSON.stringify(newColorSlice.value, null, 2)}
            </pre>
            <pre>
              newTextSlice: {JSON.stringify(newTextSlice.value, null, 2)}
            </pre>
          </div>
        )}
      </div>

      <CanvasArea
        elementsSlice={elementsSlice}
        selectedSlice={selectedSlice}
        onDelete={onDelete}
        onSelect={onSelect}
        
      />
    </div>
  );
}