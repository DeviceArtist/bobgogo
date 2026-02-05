import { getVal, setVal } from "../tools/storage";
import * as spriteHelper from "../tools/sprite";
import * as renderHelper from "../tools/renderHelper";
import { height, width } from "../conf";
import { screenshot } from "../tools/unit";
import * as GameOver from "./gameover";
import { loadScene } from "../core/looper";

let player;
const enemies = [];
let time;
let score;
let jumpTo = undefined;

export const onKeyWPress = () => {

}

export const onKeySPress = () => {

}

export const onKeyAPress = () => {
    player.vector.x = -1;
}

export const onKeyDPress = () => {
    player.vector.x = 1;
}

export const onKeyRPress = () => {

}

export const onKeyJPress = () => {
    if (jumpTo == undefined) {
        jumpTo = player.position.y - 50;
    }
}

export const onKeyKPress = () => {

}

const makeEnemy = () => {
    enemies.push(
        spriteHelper.makeSprite("enemy", { x: width, y: height - 10 }, { x: -1, y: 0 }, { w: 10, h: 10 }, "red", 1)
    );
}

export const setup = () => {
    time = 0;
    score = 0;
    const color = getVal("playerColor");
    player = spriteHelper.makeSprite("player", { x: 0, y: height - 10 }, { x: 0, y: 0 }, { w: 10, h: 10 }, color, 2);
    enemies.length = 0;
    makeEnemy();
}

export const update = () => {
    time += 1;
    if (time % 100 == 0) {
        makeEnemy();
    }

    if (jumpTo < player.position.y) {
        player.vector.y = -1;
    }

    if (jumpTo === player.position.y) {
        jumpTo = height - player.size.h;
        if (player.position.y === height - player.size.h) {
            jumpTo = undefined;
        }
    }

    if (jumpTo > player.position.y) {
        player.vector.y = 1;
    }

    spriteHelper.updatePosition(player, ...enemies);

    // if (player.position.y <= jumpTo) {
    //     player.vector.y = 1;
    // }
    // if (player.position.y >= height - player.size.h) {
    //     player.position.y = height - player.size.h;
    //     player.vector.y = 0;
    // }

    enemies.forEach(enemy => {
        if (enemy.life == 0) {
            return;
        }

        if (enemy.position.x <= -1 * enemy.size.w) {
            enemy.life = 0;
            score += 1;
        }

        if (spriteHelper.checkCollision(player, enemy)) {
            render();
            screenshot();
            const hiscore = localStorage.getItem("hiscore");
            if (hiscore) {
                if (score > hiscore) {
                    localStorage.setItem("hiscore", score);
                }
            } else {
                localStorage.setItem("hiscore", score);
            }
            setVal("score", score);
            loadScene(GameOver);
        }
    });
}

export const render = () => {
    renderHelper.fillBackground();
    renderHelper.renderSprite(player, ...enemies);
    renderHelper.renderScore(score);
}