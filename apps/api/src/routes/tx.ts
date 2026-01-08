import { Router } from "express";
import { getTransactionTrace } from "../services/trace.service.js";

export const txRouter = Router();

txRouter.get("/:hash/trace", async (req, res) => {
    try {
        const trace = await getTransactionTrace(req.params.hash);
        res.json(trace);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});