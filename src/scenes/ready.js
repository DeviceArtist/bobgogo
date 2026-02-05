import { loadScene } from "../core/looper";
import * as next from "./selectPlayer";
import * as renderHelper from "../tools/renderHelper";

export const onKeyWPress = () => {

}

export const onKeySPress = () => {
    loadScene(next);
}

export const onKeyAPress = () => {

}

export const onKeyDPress = () => {

}

export const onKeyRPress = () => {

}

export const onKeyJPress = () => {

}

export const onKeyKPress = () => {

}

export const setup = () => {

}

export const update = () => {

}

export const render = () => {
    renderHelper.fillBackground();
    renderHelper.fillTextAtCenter("hello", "Arial", 30, "#fff", 1, { x: 0, y: -5 });
    renderHelper.fillTextAtCenter("Press S to start", "Arial", 12, "#fff", 1, { x: 0, y: 20 });
}