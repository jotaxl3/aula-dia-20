import * as productService from "../services/productService.js"

export const index = async (req,res ) => {
    try {
        const products = await productService.index()
        res.status(200).send(products)

    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const produtos = await productService.show(id)
        res.status(200).send(produtos)

    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req,res ) => {
    try {
        let {name,value,size} = req.body

        const products = await productService.create(name,value,size)

        res.status(200).send("Produto cadastrado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const destroy = async (req,res ) => {
    try {
        let {id} = req.params

        const products = await productService.destroy(id)
        res.status(200).send("Produto deletado com sucesso")

    } catch (error) {
        res.status(500).send(error)
    }
}

export const update = async (req,res ) => {
    try {
        let {id} = req.params
        let {name,value,size} = req.body

        const products = await productService.update(name,value,size,id)
        res.status(200).send(products)

    } catch (error) {
        res.status(500).send(error)
    }
}