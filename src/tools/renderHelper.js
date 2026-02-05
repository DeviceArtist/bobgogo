import { getVal } from "./storage";

let ctx;
let width;
let height;
let lastScreenImage = undefined;

export const config = (c, w, h) => {
    ctx = c;
    width = w;
    height = h;
}

export const clear = () => {
    ctx.clearRect(0, 0, width, height);
}

export const fillBackground = () => {
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);
}

export const fillMask = () => {
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);
}

export const fillRect = (x, y, w, h, color) => {
    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

export const fillTextAtCenter = (text, font, size, color, alpha, offset) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const centerX = width / 2;
    const centerY = height / 2;
    ctx.font = `${size}px ${font}`;
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.fillText(text, centerX + offset.x, centerY + offset.y);
}

export const renderSprite = (...sprites) => {
    sprites.forEach(sprite => {
        ctx.fillStyle = sprite.color;
        const { size: { w, h }, position: { x, y } } = sprite;
        ctx.fillRect(x, y, w, h);
    });
}

export const renderLastScreen = () => {
    if (lastScreenImage === undefined) {
        const base64 = getVal("screen");
        const img = new Image();
        img.src = base64;
        img.onload = () => {
            lastScreenImage = img;
        }
    } else {
        ctx.drawImage(lastScreenImage, 0, 0);
    }
}

export const renderScore = (score) => {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '12px Arial';
    ctx.fillStyle = "#fff";
    ctx.fillText(score, 10, 10);
}