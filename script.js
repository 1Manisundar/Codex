import theme from "./assets/theme-sample.json" with { type: "json" };

const canvas = document.getElementById("intro-canvas");
const ctx = canvas.getContext("2d");

const text =
  "Angular Developer with 4 years of experience building enterprise-grade applications using Angular, TypeScript, RxJS, and Angular Material. Specialized in scalable component architecture, performance optimization, and accessible UI.";

function wrapText(context, value, maxWidth) {
  const words = value.split(" ");
  const lines = [];
  let current = words[0] ?? "";

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (context.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }

  if (current) lines.push(current);
  return lines;
}

function draw() {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;

  const font = `${theme.fontSize}px ${theme.fontFamily}`;
  const lineHeight = theme.lineHeight;
  const padding = theme.padding;

  canvas.width = Math.floor(width * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = font;

  const lines = wrapText(ctx, text, width - padding * 2);
  const height = padding * 2 + lines.length * lineHeight;

  canvas.style.height = `${height}px`;
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.fillStyle = theme.canvasBackground;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = theme.textColor;
  ctx.font = font;
  lines.forEach((line, index) => {
    ctx.fillText(line, padding, padding + (index + 1) * lineHeight - 6);
  });
}

window.addEventListener("resize", draw);
draw();
