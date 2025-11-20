import type { NextApiRequest, NextApiResponse } from "next";
import { getState } from "../state/store";
import { StarSystem } from "../../../lib/models";

export default function handler(_req: NextApiRequest, res: NextApiResponse<StarSystem[]>) {
  const systems = getState().galaxy;
  res.status(200).json(systems);
}
