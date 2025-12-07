class Theme {
  constructor(name, colors, font) {
    this.name = name;
    this.colors = colors;
    this.font = font;
  }

  generateCSS() {
    return `
      body {
        background-color: ${this.colors.background};
        color: ${this.colors.text};
        font-family: ${this.font};
      }

      button {
        background-color: ${this.colors.primary};
        color: white;
        border-radius: 8px;
        padding: 10px 15px;
      }
    `;
  }
}

export class ThemeFactory {
  static createTheme(type) {
    switch (type) {
      case "modern":
        return new Theme("Modern", {
          background: "#f8fafc",
          text: "#111827",
          primary: "#4f46e5",
        }, "Poppins");
      case "classic":
        return new Theme("Classic", {
          background: "#fffaf0",
          text: "#333",
          primary: "#8b4513",
        }, "Times New Roman");
      default:
        throw new Error("Unknown theme type");
    }
  }
}
