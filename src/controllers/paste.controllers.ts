import { Request, Response } from "express";
import Paste from "../models/Paste";
import { shortId } from "../utils/generatorShortId";
import crypto from "crypto";

export const createPaste = async (req: Request, res: Response) => {
const { content, maxViews = 5, expireInMinutes = 10 } = req.body;


if (!content) {
return res.status(400).json({ message: "Content is required" });
}


const shortId = crypto.randomBytes(4).toString("hex");


const expiresAt = new Date(
Date.now() + expireInMinutes * 60 * 1000
);


const paste = await Paste.create({
content,
shortId,
maxViews,
currentViews: 0,
expiresAt,
});


// ✅ BACKEND CREATES THE FULL LINK
const frontendBaseUrl =
process.env.FRONTEND_URL

const fullLink = `${frontendBaseUrl}/paste/${paste.shortId}`;


res.status(201).json({
shortId: paste.shortId,
url: fullLink,
});
};

export const getPaste = async (req: Request, res: Response) => {
  const { shortId } = req.params;

  const paste = await Paste.findOne({ shortId });

  if (!paste) {
    return res.status(404).json({ message: "Not Found" });
  }

  if (paste.expiresAt && paste.expiresAt < new Date()) {
    await paste.deleteOne();
    return res.status(404).json({ message: "Expired" });
  }

  if (paste.currentViews >= paste.maxViews) {
    await paste.deleteOne();
    return res.status(404).json({ message: "View limit reached" });
  }

  res.json({ content: paste.content });

  paste.currentViews += 1;
  await paste.save();
};
