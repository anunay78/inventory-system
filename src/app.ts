import express, { Application, Request, Response, NextFunction } from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { connectDB } from "../config/database-connection";
import partRoutes from "./routers/part.routes";

const app: Application = express();

app.use(bodyParser.json());

app.use("/api/v1/parts", partRoutes);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || "Internal Server Error" });
});

connectDB();

export default app;
