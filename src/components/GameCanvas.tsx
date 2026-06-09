import { useEffect } from "react";

import { startGame } from "../game/mainGame";

export default function GameCanvas() {
  useEffect(() => {
    startGame();
  }, []);

  return (
    <div
      id="game-container"
      style={{
        width: "100%",
        height: "100vh"
      }}
    />
  );
}