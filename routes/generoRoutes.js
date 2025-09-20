import express from "express";
import * as generoController from "../controllers/generoController.js"

const router = express.Router()

router.get("/genero", generoController.index)
router.get("/genero/:id", generoController.show)
router.post("/genero", generoController.create)
router.delete("/genero/:id", generoController.destroy)
router.put("/genero/:id", generoController.update)
export default router