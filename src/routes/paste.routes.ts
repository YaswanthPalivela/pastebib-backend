import {Router} from "express";
import {createPaste,getPaste} from "../controllers/paste.controllers"

const router = Router();

router.post("/",createPaste);
router.get("/:shortId",getPaste);

export default router