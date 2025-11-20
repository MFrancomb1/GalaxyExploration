import { GameState } from "../../../lib/models";
import { createDefaultGameState, cloneGameState } from "../../../lib/galaxy";

let gameState: GameState = createDefaultGameState();

export function getState(): GameState {
  return gameState;
}

export function setState(state: GameState) {
  gameState = cloneGameState(state);
}

export function resetState() {
  gameState = createDefaultGameState();
}
