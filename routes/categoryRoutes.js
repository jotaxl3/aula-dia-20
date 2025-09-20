import express from "express";
import * as CategoryController from "../controllers/categoryController.js"

const router = express.Router()

router.get("/categoria", CategoryController.index)
router.get("/categoria/:id", CategoryController.show)
router.post("/categoria", CategoryController.create)
router.delete("/categoria/:id", CategoryController.destroy)
router.put("/categoria/:id", CategoryController.update)

export default router