import prisma from "../config/prisma.js"

export const index = async () => {
    let results = await prisma.forma_de_pagamento.findMany()
    return results
}

export const show = async (id) => {
    let results = await prisma.forma_de_pagamento.findUnique({
        where: {
            id: Number(id)
        }
    })
    return results
}

export const create = async (name) => {
        let results = await prisma.forma_de_pagamento.create({
        data: {
            name:name
        }
    })
    return results
}

export const destroy = async (id) => {
        let results = await prisma.forma_de_pagamento.delete({
        where: {
            id: Number(id)
        }
    })
    return results
}

export const update = async (name,id) => {
        let results = await prisma.forma_de_pagamento.update({
        where: {
            id: Number(id)
        },
        data: {
            name:name
    }
    })
    return results
}
