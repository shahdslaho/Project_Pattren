import { useState, useMemo } from "react";
import UIBuilder from "./ui-builder/UIBuilder";
import { AppConfigProvider } from "./contexts/AppConfigContext";

function App() {
  const [baseColor, setBaseColor] = useState("#3498db");

  const themeSlice = useMemo(() => {
    const value = { primary: baseColor, text: baseColor === "#3498db" ? "white" : "black" };
    return { value, set: setBaseColor };
  }, [baseColor]);

  // slices
  const [elements, setElements] = useState([]);
  const [selected, setSelected] = useState(null);

  const [newType, setNewType] = useState("button");
  const [newColor, setNewColor] = useState("#000000");
  const [newText, setNewText] = useState("");
  const [newWidth, setNewWidth] = useState(100);
  const [newHeight, setNewHeight] = useState(40);
  const [imageFile, setImageFile] = useState(null);
  const [cardImageFile, setCardImageFile] = useState(null);

  const slices = {
    elementsSlice: useMemo(() => ({ value: elements, set: setElements }), [elements]),
    selectedSlice: useMemo(() => ({ value: selected, set: setSelected }), [selected]),
    newTypeSlice: useMemo(() => ({ value: newType, set: setNewType }), [newType]),
    newColorSlice: useMemo(() => ({ value: newColor, set: setNewColor }), [newColor]),
    newTextSlice: useMemo(() => ({ value: newText, set: setNewText }), [newText]),
    newWidthSlice: useMemo(() => ({ value: newWidth, set: setNewWidth }), [newWidth]),
    newHeightSlice: useMemo(() => ({ value: newHeight, set: setNewHeight }), [newHeight]),
    imageFileSlice: useMemo(() => ({ value: imageFile, set: setImageFile }), [imageFile]),
    cardImageFileSlice: useMemo(() => ({ value: cardImageFile, set: setCardImageFile }), [cardImageFile]),
  };

  return (
    <AppConfigProvider>
      <div className="appContainer">
        <h1>UI Builder Interactive</h1>
        <p>قم بسحب العناصر وتغيير ألوانها لتصميم واجهتك الخاصة 🎨</p>
        <UIBuilder themeSlice={themeSlice} {...slices} />
      </div>
    </AppConfigProvider>
  );
}

export default App;
