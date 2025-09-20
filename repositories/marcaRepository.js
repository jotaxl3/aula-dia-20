import db from "../config/db.js"
import prisma from "../config/prisma.js"

export const index = async () => {
    let results = await prisma.marca.findMany()
    return results
}

export const show = async (id) => {
    let results = await prisma.marca.findUnique({
        where: {
            id: Number(id)
        }
    })
    return results
}

export const create = async (name) => {
    let results = await prisma.marca.create({
        data:{
            name
        }
    })
    return results
}

export const destroy = async (id) => {
    let results = await prisma.marca.delete({
        where: {
            id: Number(id)
        }
    })
    return results
}

export const update = async (name,id) => {
    let results = await prisma.marca.update({
        where: {
            id: Number(id)
        },
        data: {
            name
        }
    })
    return results
}