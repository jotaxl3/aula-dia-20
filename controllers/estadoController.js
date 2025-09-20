import * as estadoService from "../services/estadoService.js"

export const index = async (req, res) => {
    try {
        const estado = await estadoService.index()
        res.status(200).send(estado)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req, res) => {
    try {
        const { id } = req.params
        const estado = await estadoService.show(id)
        res.status(200).send(estado)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req, res) => {
    try {
        const { nome, preco, estado } = req.body
        console.log(nome, preco, estado)
        await estadoService.create(nome, preco, estado)
        res.status(200).send("Estado cadastrado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const destroy = async (req, res) => {
    try {
        const { id } = req.params
        await estadoService.destroy(id)
        res.status(200).send("Estado deletado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const update = async (req, res) => {
    try {
        const { id } = req.params
        const { nome, preco, estado } = req.body
        await estadoService.update(nome, preco, estado, id)
        res.status(200).send("Estado atualizado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}
