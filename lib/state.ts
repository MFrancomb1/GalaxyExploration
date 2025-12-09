import { GameState } from "./models";

const KEY = "galaxy-game-state";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export async function loadGameState(): Promise<GameState> {
  if (isBrowser()) {
    const cached = localStorage.getItem(KEY);
    if (cached) {
      try {
        return JSON.parse(cached) as GameState;
      } catch (e) {
        console.warn("Failed to parse cached state", e);
      }
    }
  }

  const res = await fetch("/api/state/get");
  if (!res.ok) {
    throw new Error("Failed to load game state");
  }
  const state = (await res.json()) as GameState;
  persistLocal(state);
  return state;
}

export async function saveGameState(state: GameState): Promise<GameState> {
  const res = await fetch("/api/state/save", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(state)
  });
  if (!res.ok) {
    throw new Error("Failed to save game state");
  }
  const saved = (await res.json()) as GameState;
  persistLocal(saved);
  broadcastState(saved);
  return saved;
}

export function persistLocal(state: GameState) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

export async function resetGameState(): Promise<GameState> {
  if (isBrowser()) {
    localStorage.removeItem(KEY);
  }
  const res = await fetch("/api/state/get", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ reset: true })
  });
  if (!res.ok) {
    throw new Error("Failed to reset game state");
  }
  const state = (await res.json()) as GameState;
  persistLocal(state);
  broadcastState(state);
  return state;
}

function broadcastState(state: GameState) {
  if (!isBrowser()) return;
  const event = new CustomEvent("galaxy-state-updated", { detail: state });
  window.dispatchEvent(event);
}
