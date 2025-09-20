import express from "express"
import bodyParser from "body-parser"
import productRoutes from "./routes/productRoutes.js"
import generoRoutes from "./routes/generoRoutes.js"
import marcaRoutes from "./routes/marcaRoutes.js"
import forma_de_pagamentoRoutes from "./routes/forma_de_pagamentoRoutes.js"
import promocoesRoutes from "./routes/promocoesRoutes.js"
import estadoRoutes from "./routes/estadoRoutes.js"   
import categoryRoutes from "./routes/categoryRoutes.js"
import status_pedidoRoutes from "./routes/status_pedidoRoutes.js"

const app = express()
const PORT = 3000

app.use(bodyParser.json())
app.use(productRoutes)
app.use(generoRoutes)
app.use(marcaRoutes)
app.use(forma_de_pagamentoRoutes)
app.use(promocoesRoutes)
app.use(estadoRoutes)
app.use(categoryRoutes)
app.use(status_pedidoRoutes)

app.listen(PORT, () => {
    console.log(`Aplicação rodando na porta: ${PORT}`)
})


