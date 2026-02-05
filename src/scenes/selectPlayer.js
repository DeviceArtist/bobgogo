import { height } from "../conf";
import { loadScene } from "../core/looper";
import { setVal } from "../tools/storage";
import * as renderHelper from "../tools/renderHelper";
import * as next from "./stage‌1";
import { regKey, releaseKey } from "../core/looper";

let x = 40;

export const onKeyWPress = () => {

}

export const onKeySPress = () => {

}

export const onKeyAPress = () => {
    releaseKey("a");
    x -= 60;
    if (x < 0) {
        x = 220;
    }
}

export const onKeyDPress = () => {
    releaseKey("d");
    x += 60;
    if (x > 220) {
        x = 40;
    }
}

export const onKeyRPress = () => {

}

export const onKeyJPress = () => {
    switch (x) {
        case 40:
            setVal("playerColor", "pink");
            break;
        case 100:
            setVal("playerColor", "green");
            break;
        case 160:
            setVal("playerColor", "yellow");
            break;
        case 220:
            setVal("playerColor", "blue");
            break;
        default:
            break;
    }
    loadScene(next);
    releaseKey("j");
}

export const onKeyKPress = () => {

}

export const setup = () => {

}

export const update = () => {

}

export const render = () => {
    renderHelper.fillBackground();
    renderHelper.fillTextAtCenter("Select User", "Arial", 30, "#fff", 1, { x: 0, y: -1 * height / 3 + 30 });
    renderHelper.fillTextAtCenter("use A & D select and Press J OK", "Arial", 12, "#fff", 1, { x: 0, y: -1 * height / 3 + 50 });
    renderHelper.fillRect(x - 2, 118, 34, 34, "red");

    renderHelper.fillRect(40, 120, 30, 30, "pink");
    renderHelper.fillRect(100, 120, 30, 30, "green");
    renderHelper.fillRect(160, 120, 30, 30, "yellow");
    renderHelper.fillRect(220, 120, 30, 30, "blue");
}