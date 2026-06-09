import Phaser from "phaser";

import { BootScene } from "../scenes/BootScene";
import { GameScene } from "../scenes/GameScene";

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,

  width: 1280,
  height: 720,

  parent: "game-container",

  backgroundColor: "#000000",

  scene: [
    BootScene,
    GameScene
  ],

  physics: {
    default: "arcade",
    arcade: {
      gravity: {
        y: 1000,
        x: 0
      }
    }
  }
};