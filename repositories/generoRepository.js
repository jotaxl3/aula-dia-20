import db from "../config/db.js"
import prisma from "../config/prisma.js"

export const index = async () => {
    let results = await prisma.genero.findMany()
    return results
}

export const show = async (id) => {
    let results = await prisma.genero.findUnique({
        where:{
            id: Number(id)
        }
    })
    return results
}

export const create = async (name) => {
    let results = await prisma.genero.create({
        data:{
            name,
        }
    })
    return results
}

export const destroy = async (id) => {
    let results = await prisma.genero.delete({
        where: {
            id: Number(id)
        }
    })
    return results
}

export const update = async (name, id) => {
    let results = await prisma.genero.update({
        where: {
            id: Number(id)
        },
        data: {
            name,
        }
    })
    return results
}