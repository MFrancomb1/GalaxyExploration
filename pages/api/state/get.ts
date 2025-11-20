import type { NextApiRequest, NextApiResponse } from "next";
import { getState, resetState, setState } from "./store";
import { createDefaultGameState, cloneGameState } from "../../../lib/galaxy";
import { GameState } from "../../../lib/models";

export default function handler(req: NextApiRequest, res: NextApiResponse<GameState>) {
  if (req.method === "POST" && req.body?.reset) {
    resetState();
    return res.status(200).json(cloneGameState(getState()));
  }

  const state = getState();
  if (!state) {
    setState(createDefaultGameState());
  }

  return res.status(200).json(cloneGameState(getState()));
}
