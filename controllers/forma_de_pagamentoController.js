import * as forma_de_pagamentoService from "../services/forma_de_pagamentoService.js"

export const index = async (req,res ) => {
    try {
        const produtos = await forma_de_pagamentoService.index()
        res.status(200).send(produtos)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const produtos = await forma_de_pagamentoService.show(id)
        res.status(200).send(produtos)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req,res ) => {
    try {
        let {name} = req.body
        const produtos = await forma_de_pagamentoService.create(name)
        res.status(200).send("Forma de Pagamento cadastrada com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const destroy = async (req,res ) => {
    try {
        let {id} = req.params
        const produtos = await forma_de_pagamentoService.destroy(id)
        res.status(200).send("Forma de pagamento deletada com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const update = async (req,res ) => {
    try {
        let {id} = req.params
        let {name} = req.body
        const produtos = await forma_de_pagamentoService.update(name,id)
        res.status(200).send("Forma de pagamento atualizado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}