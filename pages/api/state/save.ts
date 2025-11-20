import type { NextApiRequest, NextApiResponse } from "next";
import { GameState } from "../../../lib/models";
import { setState } from "./store";
import { cloneGameState } from "../../../lib/galaxy";

export default function handler(req: NextApiRequest, res: NextApiResponse<GameState | { error: string }>) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const incoming = req.body as GameState | undefined;
  if (!incoming) {
    return res.status(400).json({ error: "Invalid body" });
  }

  setState(incoming);
  return res.status(200).json(cloneGameState(incoming));
}
