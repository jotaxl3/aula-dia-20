import db from "../config/db.js"
import prisma from "../config/prisma.js"

export const index = async () => {
    let results = await prisma.status_pedido.findMany()
    return results
}

export const show = async (id) => {
    let results = await prisma.status_pedido.findUnique({
        where: {
            id: Number(id)
        }
})
    return results
}

export const create = async (nome) => {
    let results = await prisma.status_pedido.create({
        data:{
            nome
        }
    })
    return results
}

export const destroy = async (id) => {
    let results = await prisma.status_pedido.delete({
        where: {
            id: Number(id)
        }
    })
    return results
}

export const update = async (nome,id) => {
    let results = await prisma.status_pedido.update({
        where:{
            id: Number(id)
        },
        data:{
            nome
        }
    })
    return results
}