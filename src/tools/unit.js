import { setVal, getVal } from "./storage";
import { debug } from "./../conf";
import { setDoNothing } from "../core/looper";

export const log = (...value) => {
    if (debug) {
        value.forEach(v => {
            console.log(v);
        })
    }
}

export const screenshot = () => {
    setDoNothing(true);
    const canvas = getVal("canvas");
    const base64String = canvas.toDataURL("image/jpeg");
    setVal("screen", base64String);
    setDoNothing(false);
}