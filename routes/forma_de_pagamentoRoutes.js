import express from "express";
import * as forma_de_pagamentoController from "../controllers/forma_de_pagamentoController.js"

const router = express.Router()

router.get("/forma_de_pagamento", forma_de_pagamentoController.index)
router.get("/forma_de_pagamento/:id", forma_de_pagamentoController.show)
router.post("/forma_de_pagamento", forma_de_pagamentoController.create)
router.delete("/forma_de_pagamento/:id", forma_de_pagamentoController.destroy)
router.put("/forma_de_pagamento/:id", forma_de_pagamentoController.update)
export default router
