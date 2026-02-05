import * as renderHelper from "../tools/renderHelper";
import { getVal } from "../tools/storage";
import * as SelectPlayer from "./selectPlayer";
import { loadScene } from "../core/looper";

export const onKeyWPress = () => {

}

export const onKeySPress = () => {

}

export const onKeyAPress = () => {

}

export const onKeyDPress = () => {

}

export const onKeyRPress = () => {
    loadScene(SelectPlayer);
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
    renderHelper.renderLastScreen();
    renderHelper.fillMask();
    const hiscore = localStorage.getItem("hiscore");
    renderHelper.fillTextAtCenter("GameOver", "Arial", 30, "#fff", 1, { x: 0, y: -15 });
    renderHelper.fillTextAtCenter(`this score:${getVal("score")}`, "Arial", 12, "#fff", 1, { x: 0, y: 10 });
    renderHelper.fillTextAtCenter(`hi   score:${hiscore}`, "Arial", 12, "#fff", 1, { x: 0, y: 25 });
    renderHelper.fillTextAtCenter("Press R to Restart", "Arial", 12, "#fff", 1, { x: 0, y: 40 });
}