import * as promocoesService from "../services/promocoesService.js"

export const index = async (req,res ) => {
    try {
        const promocoes = await promocoesService.index()
        console.log
        res.status(200).send(promocoes)
    } catch (error) {
        res.status(500).send(error)
    }
}
export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const promocoes = await promocoesService.show(id)
        res.status(200).send(promocoes)
    } catch (error) {
        res.status(500).send(error)
    }
}
export const create = async (req,res ) => {
    try {
        let {name,value,start_date,end_date} = req.body
        const promocoes = await promocoesService.create(name,value,start_date,end_date)
        res.status(200).send("Promoção cadastrada com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}
export const destroy = async (req,res ) => {
    try {
        let {id} = req.params
        const promocoes = await promocoesService.destroy(id)
        res.status(200).send("Promoção deletada com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}
export const update = async (req,res ) => {
    try {
        let {id} = req.params
        let {name,value,start_date,end_date} = req.body
        const promocoes = await promocoesService.update(name,value,start_date,end_date,id)
        res.status(200).send("Promoção Atualizada com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}