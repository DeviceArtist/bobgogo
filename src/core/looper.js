import { width, height, fps } from "../conf.js";
import { getVal, setVal } from "../tools/storage.js";
import { log } from "../tools/unit.js";
import { getValOnceAndReset } from "../tools/storage.js";
import * as renderHelper from "../tools/renderHelper.js";

let pause = false;
let donothing = false;
const keys = [];

export const regKey = (key) => {
    if (!keys.includes(key)) {
        keys.push(key);
    }
}

export const releaseKey = (key) => {
    const index = keys.indexOf(key);
    if (index !== -1) {
        keys.splice(index, 1);
    }
}

export const setDoNothing = (value) => {
    donothing = value;
}

let scene = {
    onKeyWPress: () => { },
    onKeySPress: () => { },
    onKeyAPress: () => { },
    onKeyDPress: () => { },
    onKeyRPress: () => { },
    onKeyJPress: () => { },
    onKeyKPress: () => { },
    setup: () => { },
    update: () => { },
    render: () => { }
}

const looper = () => {



    setTimeout(() => {
        looper();
    }, 1000 / fps);


    if (donothing) {
        return false;
    }

    renderHelper.clear();
    if (!pause) {
        keys.forEach(key => {
            switch (key) {
                case "w":
                    scene.onKeyWPress();
                    break;
                case "s":
                    scene.onKeySPress();
                    break;
                case "a":
                    scene.onKeyAPress();
                    break;
                case "d":
                    scene.onKeyDPress();
                    break;
                case "r":
                    scene.onKeyRPress();
                    break;
                case "p":
                    pause = !pause;
                    releaseKey("p");
                    //
                    break;
                case "j":
                    scene.onKeyJPress();
                    break;
                case "k":
                    scene.onKeyKPress();
                    break;
                default:
                    break;
            }
            
        });
        scene.update();
        scene.render();
    }
    else if (pause) {
        renderHelper.fillMask();
        renderHelper.fillTextAtCenter("Pause", "Arial", 30, "#fff", 1, { x: 0, y: 0 });

        if (keys.includes("p")) {
            releaseKey("p");
            pause = false;
        }
    }
}

export const start = (s) => {
    log("start");
    setVal("status", "ready");
    looper();
    loadScene(s);
}

export const loadScene = (s) => {
    scene = s;
    scene.setup();
}