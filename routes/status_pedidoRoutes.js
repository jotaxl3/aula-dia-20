import * as status_pedidoController from "../controllers/status_pedidoController.js"
import express from "express"

const router = express.Router()

router.get("/status_pedidos", status_pedidoController.index)
router.get("/status_pedidos/:id", status_pedidoController.show)
router.post("/status_pedidos", status_pedidoController.create)
router.delete("/status_pedidos/:id", status_pedidoController.destroy)
router.put("/status_pedidos/:id", status_pedidoController.update)
export default router