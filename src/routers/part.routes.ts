import { Router } from "express";
import { createPart, addToInventory, getAllParts, getAllInventory } from "../controllers/part.controller";

const router = Router();

router.post("/create-part", createPart);
router.post("/inventory/:partId/add-to-inventory", addToInventory);
router.get("/get-all-parts", getAllParts);
router.get("/inventory/get-all-inventory", getAllInventory);

export default router;
