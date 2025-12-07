import { useState } from 'react';
import useSlice from './useSliceHook';

export default function useUIBuilderSlices() {
  const elementsSlice = useSlice(useState([]));
  const selectedSlice = useSlice(useState(null));
  const newTypeSlice = useSlice(useState('button'));
  const newColorSlice = useSlice(useState('#4f46e5'));
  const newWidthSlice = useSlice(useState(150));
  const newHeightSlice = useSlice(useState(50));
  const newTextSlice = useSlice(useState('عنصر جديد'));
  const imageFileSlice = useSlice(useState(null));
  const cardImageFileSlice = useSlice(useState(null));
  const newCardDescSlice = useSlice(useState(''));

  return {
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
  };
}
