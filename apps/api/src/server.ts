import express from "express";
import { txRouter } from './routes/tx';

export function createServer() {
    const app = express();
    app.use(express.json());
    app.use("/tx", txRouter);

    return app;
}