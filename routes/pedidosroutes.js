import express from "express";
import * as CategoryController from "../controllers/pedidosController.js"

const router = express.Router()

router.get("/pedido", pedidosController.index)
router.get("/pedido/:id", pedidosController.show)
router.post("/pedido", pedidosController.create)
router.delete("/pedido/:id", pedidosController.destroy)
router.put("/pedido/:id", pedidosController.update)

export default router