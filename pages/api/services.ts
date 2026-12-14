import type { NextApiRequest, NextApiResponse } from "next";
import { services } from "../../data";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ services });
}
