import React from 'react';
import { SketchPicker } from 'react-color';
import '../../styles/UIBuilder.css';
export default function AddPanel({
  newTypeSlice,
  imageFileSlice,
  cardImageFileSlice,
  newTextSlice,
  newCardDescSlice,
  newColorSlice,
  newWidthSlice,
  newHeightSlice,
  addElement,
  exportToFile,
  showSlices,
  setShowSlices,
}) {
  return (
    <div className="settingsPanel">
      <h3>⚙️ إعداد العنصر الجديد</h3>
      <label className="formLabel">نوع العنصر:</label>
      <select className="formInput" value={newTypeSlice.value} onChange={e => newTypeSlice.set(e.target.value)}>
        <option value="button">زر</option>
        <option value="text">نص</option>
        <option value="card">بطاقة</option>
        <option value="image">صورة</option>
      </select>

      {newTypeSlice.value === "image" && (
        <>
          <label className="formLabel">📷 اختر صورة:</label>
          <input className="formInput" type="file" accept="image/*" onChange={e => imageFileSlice.set(e.target.files[0])} />
          {imageFileSlice.value && <p>تم اختيار: {imageFileSlice.value.name}</p>}
        </>
      )}

      {newTypeSlice.value === "card" && (
        <>
          <label className="formLabel">📷 صورة البطاقة (اختياري):</label>
          <input className="formInput" type="file" accept="image/*" onChange={e => cardImageFileSlice.set(e.target.files[0])} />

          {cardImageFileSlice.value && <p>تم اختيار: {cardImageFileSlice.value.name}</p>}

          <label className="formLabel">✏️ نص الكارد:</label>
          <input
            className="formInput"
            type="text"
            value={newTextSlice.value}
            onChange={e => newTextSlice.set(e.target.value)}
          />
          <label className="formLabel">📝 وصف البطاقة:</label>
          <textarea
            className="formInput"
            value={newCardDescSlice.value}
            onChange={e => newCardDescSlice.set(e.target.value)}
            style={{ height: "60px" }}
          ></textarea>
        </>
      )}

      {newTypeSlice.value !== "image" && newTypeSlice.value !== "card" && (
        <>
          <label className="formLabel">🎨 اللون:</label>
          <SketchPicker color={newColorSlice.value} onChange={c => newColorSlice.set(c.hex)} />

          <label className="formLabel" style={{ marginTop: "10px" }}>النص داخل العنصر:</label>
          <input className="formInput" type="text" value={newTextSlice.value} onChange={e => newTextSlice.set(e.target.value)}  />
        </>
      )}

      <label className="formLabel">العرض (px):</label>
      <input className="formInput" type="number" value={newWidthSlice.value} onChange={e => newWidthSlice.set(Number(e.target.value))}  />
      <label className="formLabel">الارتفاع (px):</label>
      <input className="formInput" type="number" value={newHeightSlice.value} onChange={e => newHeightSlice.set(Number(e.target.value))}  />

      <div className="btn-row" style={{ marginTop: 10 }}>
        <button className="btn btn-sm btn-primary" onClick={addElement}>➕ أضف العنصر</button>
        <button className="btn btn-sm btn-secondary" onClick={exportToFile}>💾 تصدير</button>
        <button className="btn btn-sm btn-ghost" onClick={() => setShowSlices(!showSlices)}>
          {showSlices ? "🙈 إخفاء Slices" : "👀 عرض Slices"}
        </button>
      </div>
    </div>
  );
}
