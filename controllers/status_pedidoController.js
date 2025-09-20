import * as status_pedidoService from "../services/status_pedidoService.js"

export const index = async (req,res ) => {
    try {
        const status_pedidos = await status_pedidoService.index()
        res.status(200).send(status_pedidos)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const status_pedidos = await status_pedidoService.show(id)
        res.status(200).send(status_pedidos)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req,res ) => {
    try {
        let {nome} = req.body
        const status_pedidos = await status_pedidoService.create(nome)
        res.status(200).send("Status de pedido criado")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const destroy = async (req,res ) => {
    try {
        let {id} = req.params
        const status_pedidos = await status_pedidoService.destroy(id)
        res.status(200).send("Status de pedido deletado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const update = async (req,res ) => {
    try {
        let {id} = req.params
        let {nome} = req.body
        const status_pedidos = await status_pedidoService.update(nome,id)
        res.status(200).send("Status de pedido atualizado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}