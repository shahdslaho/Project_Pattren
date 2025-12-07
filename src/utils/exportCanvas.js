export function exportCanvas(elements) {
  const bodyContent = elements.map(el => {
    switch(el.type) {
      case "button":
        return `<button style="background:${el.color};width:${el.width}px;height:${el.height}px;border-radius:8px;color:#fff;border:none;">${el.text}</button>`;
      case "text":
        return `<p style="color:${el.color};font-size:${el.fontSize}px;">${el.text}</p>`;
      case "card":
        return `<div style="width:${el.width}px;height:${el.height}px;background:#fff;color:${el.color};border-radius:8px;padding:12px;box-shadow:0 2px 6px rgba(0,0,0,0.12);">
                  ${el.cardImage ? `<img src="${el.cardImage}" style="max-width:100%;height:auto;border-radius:6px;margin-bottom:8px;"/>` : ''}
                  <h4 style="margin:0 0 6px 0;">${el.text}</h4>
                 <p style="margin:0;color:#666;">${el.cardDesc || ""}</p>

                </div>`;
      case "image":
        return `<img src="${el.imageUrl}" width="${el.width}" height="${el.height}" style="object-fit:cover;" alt="${el.text || ''}" />`;
      default:
        return `<div>${el.text}</div>`;
    }
  }).join("\n");

  const fullHtml = `<!doctype html>
<html lang="ar">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Exported Canvas</title>
<style>
  body { font-family: Poppins, Arial, sans-serif; padding:20px; background: #f7f7f7; }
  .canvas-root { display: flex; flex-wrap: wrap; gap: 12px; }
  button { cursor: pointer; }
</style>
</head>
<body>
  <div class="canvas-root">
    ${bodyContent}
  </div>
</body>
</html>`;

  const blob = new Blob([fullHtml], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "canvas.html";
  a.click();
  URL.revokeObjectURL(url);
}
