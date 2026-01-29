import mongoose, { Schema, Document } from "mongoose";

export interface IPaste extends Document {
  content: string;
  shortId: string;
  maxViews: number;
  currentViews: number;
  expiresAt?: Date | null;
}

const PasteSchema = new Schema<IPaste>(
  {
    content: {
      type: String,
      required: true,
    },
    shortId: {
      type: String,
      unique: true,
      index: true,
    },
    maxViews: {
      type: Number,
      default: 3,
    },
    currentViews: {
      type: Number,
      default: 0,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);


PasteSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Paste = mongoose.model<IPaste>("Paste", PasteSchema);
export default Paste;