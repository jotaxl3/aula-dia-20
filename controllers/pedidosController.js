import * as status_pedidoRoutesService from "../services/pedidosservice.js"

export const index = async (req,res ) => {
    try {
        const pedido = await pedidosService.index()
        res.status(200).send(pedidos)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const pedido = await pedidosService.show(id)
        res.status(200).send(pedidos)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req,res ) => {
    try {
        let {rastreamento} = req.body
        const pedido = await pedidosService.create(rastreamento)
        res.status(200).send("Pedido cadastrado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const destroy = async (req,res ) => {
    try {
        let {id} = req.params
        const pedido = await pedidosService.destroy(id)
        res.status(200).send("Pedido deletado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const update = async (req,res ) => {
    try {
        let {id} = req.params
        let {rastreamento} = req.body
        const pedido = await pedidosService.update(rastreamento)
        res.status(200).send("Pedido Atualizado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}