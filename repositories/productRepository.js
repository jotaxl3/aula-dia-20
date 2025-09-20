import prisma from "../config/prisma.js"

export const index = async () => {
    let results = await prisma.products.findMany()
    return results
}

export const show = async (id) => {
    let results = await prisma.products.findUnique({
        where: {
            id: Number(id)
        }
    })
    return results
}

export const create = async (name,value,size) => {
    let results = await prisma.products.create({
        data:{
            name,
            value,
            size
        }
    })
    return results
}

export const destroy = async (id) => {
    let results = await prisma.products.delete({
        where: {
            id: Number(id)
        }
    })
    return results
}

export const update = async (name,value,size,id) => {
    let results = await prisma.products.update({
        where: {
            id: Number(id)
        },
        data: {
            name,
            value,
            size
        }
    })
    return results
}