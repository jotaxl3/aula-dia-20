import prisma from "../config/prisma.js"

export const index = async () => {
    return await prisma.estado.findMany()
}

export const show = async (id) => {
    return await prisma.estado.findUnique({
        where: { id: Number(id) }
    })
}

export const create = async (nome, preco, estado) => {
    return await prisma.estado.create({
        data: {
            nome,
            preco,
            estado
        }
    })
}

export const destroy = async (id) => {
    return await prisma.estado.delete({
        where: { id: Number(id) }
    })
}

export const update = async (nome, preco, estado, id) => {
    return await prisma.estado.update({
        where: { id: Number(id) },
        data: {
            nome,
            preco,
            estado
        }
    })
}
