import { width, height } from "./conf";
import { start } from "./core/looper";
import { setVal } from "./tools/storage";
import { log } from "./tools/unit";
import * as ready from "./scenes/ready";
import * as renderHelper from "./tools/renderHelper";
import { regKey, releaseKey } from "./core/looper";

const app = document.querySelector("#app");
const canvas = document.createElement("canvas");
setVal("canvas", canvas);
const ctx = canvas.getContext('2d');

canvas.width = width;
canvas.height = height;
app.appendChild(canvas);

document.addEventListener("keydown", ({ key }) => {
    regKey(key);
});
document.addEventListener("keyup", ({ key }) => {
    releaseKey(key);
});

renderHelper.config(ctx, width, height);
start(ready);