import { Request, Response } from "express";
import PartService from "../services/part.service";

const service = new PartService();

export const createPart = async (req: Request, res: Response) => {
  try {
    const part = await service.createPart(req.body);
    res.status(201).json({ status: "SUCCESS", data: part });
  } catch (err: any) {
    res.status(400).json({ status: "FAILED", message: err.message });
  }
};

export const addToInventory = async (req: Request, res: Response) => {
  try {
    const { partId } = req.params;
    const { quantity } = req.body;
    const updatedPart = await service.addToInventory(partId, quantity);
    res.json({ status: "SUCCESS", data: updatedPart });
  } catch (err: any) {
    res.status(400).json({ status: "FAILED", message: err.message });
  }
};

export const getAllParts = async (_req: Request, res: Response) => {
  try {
    const parts = await service.getAllParts();
    res.json({ status: "SUCCESS", data: parts });
  } catch (err: any) {
    res.status(500).json({ status: "FAILED", message: err.message });
  }
};

export const getAllInventory = async (_req: Request, res: Response) => {
  try {
    const inventory = await service.getAllInventory();
    res.json({ status: "SUCCESS", data: inventory });
  } catch (err: any) {
    res.status(500).json({ status: "FAILED", message: err.message });
  }
};
