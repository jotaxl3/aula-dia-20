import * as marcaService from "../services/marcaService.js"

export const index = async (req,res ) => {
    try {
        const marcas = await marcaService.index()
        res.status(200).send(marcas)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const marcas = await marcaService.show(id)
        res.status(200).send(marcas)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req,res ) => {
    try {
        let {name} = req.body
        const marcas = await marcaService.create(name)
        res.status(200).send("Marca cadastrada com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const destroy = async (req,res ) => {
    try {
        let {id} = req.params
        const marca = await marcaService.destroy(id)
        res.status(200).send("Marca deletada com sucesso.")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const update = async (req,res ) => {
    try {
        let {id} = req.params
        let {name} = req.body
        const marcas = await marcaService.update(name,id)
        res.status(200).send("Marca Atualizada com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}