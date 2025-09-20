import * as categoryService from "../services/categoryService.js"

export const index = async (req,res ) => {
    try {
        const categoria = await categoryService.index()
        res.status(200).send(categoria)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const categoria = await categoryService.show(id)
        res.status(200).send(categoria)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req,res ) => {
    try {
        let {name,value,size} = req.body
        const categoria = await categoryService.create(name,value,size)
        res.status(200).send("Produto cadastrado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const destroy = async (req,res ) => {
    try {
        let {id} = req.params
        const categoria = await categoryService.destroy(id)
        res.status(200).send("Produto deletado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const update = async (req,res ) => {
    try {
        let {id} = req.params
        let {name,value,size} = req.body
        const categoria = await categoryService.update(name,value,size,id)
        res.status(200).send("Produto Atualizado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}