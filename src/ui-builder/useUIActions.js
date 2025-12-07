import { exportCanvas } from '../utils/exportCanvas';

export default function useUIActions({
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
}) {
  const addCardWithoutImage = () => {
    const elements = elementsSlice.value;
    elementsSlice.set([...elements, {
      id: Date.now(),
      type: 'card',
      text: newTextSlice.value,
      cardDesc: newCardDescSlice.value,
      color: newColorSlice.value,
      width: newWidthSlice.value,
      height: newHeightSlice.value,
      fontSize: 16,
      x: 50,
      y: 50,
      selected: false,
      cardImage: null,
    }]);
    newTextSlice.set('عنصر جديد');
  };

  const addElement = () => {
    const elements = elementsSlice.value;
    const newType = newTypeSlice.value;
    const newColor = newColorSlice.value;
    const newWidth = newWidthSlice.value;
    const newHeight = newHeightSlice.value;
    const newText = newTextSlice.value;
    const imageFile = imageFileSlice.value;
    const cardImageFile = cardImageFileSlice.value;

    if (newType === 'image' && !imageFile) {
      alert('يرجى اختيار صورة قبل الإضافة!');
      return;
    }

    if (newType === 'image') {
      const reader = new FileReader();
      reader.onload = () => {
        elementsSlice.set([...elements, {
          id: Date.now(),
          type: newType,
          text: newText,
          color: newColor,
          width: newWidth,
          height: newHeight,
          fontSize: 16,
          x: 50,
          y: 50,
          selected: false,
          imageUrl: reader.result,
        }]);
        imageFileSlice.set(null);
        newTextSlice.set('عنصر جديد');
      };
      reader.readAsDataURL(imageFile);
    } else if (newType === 'card') {
      const reader = new FileReader();
      reader.onload = () => {
        elementsSlice.set([
          ...elements,
          {
            id: Date.now(),
            type: newType,
            text: newTextSlice.value,
            cardDesc: newCardDescSlice.value,
            color: newColorSlice.value,
            width: newWidthSlice.value,
            height: newHeightSlice.value,
            fontSize: 16,
            x: 50,
            y: 50,
            selected: false,
            cardImage: cardImageFile ? reader.result : null,
          }
        ]);

        cardImageFileSlice.set(null);
        newTextSlice.set('عنصر جديد');
        newCardDescSlice.set('');
      };

      if (cardImageFile) reader.readAsDataURL(cardImageFile);
      else addCardWithoutImage();
    } else {
      elementsSlice.set([...elements, {
        id: Date.now(),
        type: newType,
        text: newText,
        cardDesc: newCardDescSlice.value,
        color: newColor,
        width: newWidth,
        height: newHeight,
        fontSize: 16,
        x: 50,
        y: 50,
        selected: false,
        imageUrl: null,
      }]);
      newTextSlice.set('عنصر جديد');
    }
  };

  const onSelect = (id) => {
    selectedSlice.set(id);
    elementsSlice.set(elementsSlice.value.map(el => ({ ...el, selected: el.id === id })));
  };

  const onDelete = (id) => elementsSlice.set(elementsSlice.value.filter(el => el.id !== id));

  const exportToFile = () => exportCanvas(elementsSlice.value);

  return {
    addElement,
    addCardWithoutImage,
    onSelect,
    onDelete,
    exportToFile,
  };
}
