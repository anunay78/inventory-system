import { Schema, model, Document, Types } from "mongoose";

export interface IPart extends Document {
  name: string;
  type: "RAW" | "ASSEMBLED";
  quantity: number;
  parts?: { part: Types.ObjectId; quantity: number }[];
}

const PartSchema = new Schema<IPart>(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ["RAW", "ASSEMBLED"], required: true },
    quantity: { type: Number, default: 0 },
    parts: [
      {
        part: { type: Schema.Types.ObjectId, ref: "Part", required: false },
        quantity: { type: Number, required: false },
      },
    ],
  },
  { timestamps: true }
);

export default model<IPart>("Part", PartSchema);
