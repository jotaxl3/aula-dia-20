import * as generoService from "../services/generoService.js"

export const index = async (req,res ) => {
    try {
        const genero = await generoService.index()
        res.status(200).send(genero)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const genero = await generoService.show(id)
        res.status(200).send(genero)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req,res ) => {
    try {
        let {name} = req.body
        const products = await generoService.create(name)
        res.status(200).send("Gênero cadastrado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const destroy = async (req,res ) => {
    try {
        let {id} = req.params
        const products = await generoService.destroy(id)
        res.status(200).send("Gênero deletado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const update = async (req,res) => {
    try {
        let {id} = req.params
        let {name} = req.body
        const genero = await generoService.update(name,id)
        res.status(200).send(genero)
    } catch (error) {
        res.status(500).send(error)
    }
}