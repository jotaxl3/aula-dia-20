import express from "express";
import * as marcaController from "../controllers/marcaController.js"

const router = express.Router()

router.get("/marca", marcaController.index)
router.get("/marca/:id", marcaController.show)
router.post("/marca", marcaController.create)
router.delete("/marca/:id", marcaController.destroy)
router.put("/marca/:id", marcaController.update)

export default router