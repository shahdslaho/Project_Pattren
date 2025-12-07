import React from 'react';
import DeleteButton from './DeleteButton';
import '../../styles/UIBuilder.css';

export default function EditInspector({ selectedSlice, elementsSlice, onDelete }) {
  const sel = elementsSlice.value.find(e => e.id === selectedSlice.value);
  if (!sel) return null;

  return (
    <div className="settingsPanel">
      <h3>✏️ تحرير العنصر المحدد</h3>

      <label className="formLabel">النص:</label>
      <input className="formInput" value={sel.text} onChange={e => {
        elementsSlice.set(elementsSlice.value.map(el => el.id === sel.id ? { ...el, text: e.target.value } : el));
      }} />

      <label className="formLabel">اللون:</label>
      <input className="formInput" type="color" value={sel.color || "#000000"} onChange={e => {
        elementsSlice.set(elementsSlice.value.map(el => el.id === sel.id ? { ...el, color: e.target.value } : el));
      }} />

      <label className="formLabel">العرض (px):</label>
      <input className="formInput" type="number" value={sel.width} onChange={e => {
        const val = Number(e.target.value) || sel.width;
        elementsSlice.set(elementsSlice.value.map(el => el.id === sel.id ? { ...el, width: val } : el));
      }} />

      <label className="formLabel">الارتفاع (px):</label>
      <input className="formInput" type="number" value={sel.height} onChange={e => {
        const val = Number(e.target.value) || sel.height;
        elementsSlice.set(elementsSlice.value.map(el => el.id === sel.id ? { ...el, height: val } : el));
      }} />

      <label className="formLabel">حجم الخط (px):</label>
      <input className="formInput" type="number" value={sel.fontSize} onChange={e => {
        const val = Number(e.target.value) || sel.fontSize;
        elementsSlice.set(elementsSlice.value.map(el => el.id === sel.id ? { ...el, fontSize: val } : el));
      }} />

      <div className="inspectorControls">
        <button className="btn btn-sm btn-primary" onClick={() => { alert("تم حفظ التعديلات."); }}>💾 حفظ</button>

        <DeleteButton onDelete={onDelete} id={sel.id} onClear={() => selectedSlice.clear()} />
      </div>
    </div>
  );
}
