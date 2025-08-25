import PartModel, { IPart } from "../models/part.model";
import mongoose from "mongoose";

export default class PartService {
  async createPart(data: Partial<IPart>) {
    if (!data.name || !data.type) {
      throw new Error("Name and type are required");
    }

    const exists = await PartModel.findOne({ name: data.name });
    if (exists) {
      throw new Error(`Part with name '${data.name}' already exists`);
    }

    const part = new PartModel({
      name: data.name,
      type: data.type,
      quantity: 0,
      parts: data.type === "ASSEMBLED" ? data.parts || [] : [],
    });

    return part.save();
  }

  async addToInventory(partId: string, quantity: number) {
    if (quantity <= 0) throw new Error("Quantity must be greater than zero");

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const part = await PartModel.findById(partId).session(session);
      if (!part) throw new Error("Part not found");

      if (part.type === "RAW") {
        part.quantity += quantity;
        await part.save({ session });
      } else if (part.type === "ASSEMBLED") {
        if (!part.parts || part.parts.length === 0) {
          throw new Error("Assembled part has no constituent parts defined");
        }

        for (const reqPart of part.parts) {
          const requiredTotal = reqPart.quantity * quantity;
          const child = await PartModel.findById(reqPart.id).session(session);

          if (!child) {
            throw new Error(`Constituent part not found: ${reqPart.id}`);
          }

          if (child.quantity < requiredTotal) {
            throw new Error(
              `Insufficient quantity - ${child.name} (required: ${requiredTotal}, available: ${child.quantity})`
            );
          }
        }

        for (const reqPart of part.parts) {
          const requiredTotal = reqPart.quantity * quantity;
          await PartModel.findByIdAndUpdate(
            reqPart.id,
            { $inc: { quantity: -requiredTotal } },
            { session }
          );
        }

        part.quantity += quantity;
        await part.save({ session });
      }

      await session.commitTransaction();
      session.endSession();

      return { status: "SUCCESS" };
    } catch (err: any) {
      await session.abortTransaction();
      session.endSession();
      return { status: "FAILED", message: err.message };
    }
  }

  async getAllParts() {
    return PartModel.find({});
  }

  async getAllInventory() {
    return PartModel.find({ quantity: { $gt: 0 } });
  }
}
