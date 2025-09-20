import express from "express";
import * as promocoesController from "../controllers/promocoesController.js"

const router = express.Router()

router.get("/promocoes", promocoesController.index)
router.get("/promocoes/:id", promocoesController.show)
router.post("/promocoes", promocoesController.create)
router.delete("/promocoes/:id", promocoesController.destroy)
router.put("/promocoes/:id", promocoesController.update)

export default router