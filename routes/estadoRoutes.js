import express from "express";
import * as estadoController from "../controllers/estadoController.js";

const router = express.Router();

router.get("/estado", estadoController.index);
router.get("/estado/:id", estadoController.show);
router.post("/estado", estadoController.create);
router.delete("/estado/:id", estadoController.destroy);
router.put("/estado/:id", estadoController.update);

export default router;
