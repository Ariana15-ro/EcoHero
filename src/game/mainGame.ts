import Phaser from "phaser";

import { gameConfig } from "./config/gameConfig";

let game: Phaser.Game | null = null;

export const startGame = () => {
  if (!game) {
    game = new Phaser.Game(gameConfig);
  }

  return game;
};