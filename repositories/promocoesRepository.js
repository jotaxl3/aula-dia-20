import db from "../config/db.js"
import prisma from "../config/prisma.js"

export const index = async () => {
    let results = await prisma.promocoes.findMany()
    return results
}
export const show = async (id) => {
    let results = await prisma.promocoes.findUnique({
        where: {
            id: Number(id)
        }
    })
    return results
}
export const create = async (name,value,start_date,end_date) => {
    let results = await prisma.promocoes.create({
        data:{
           name,value,start_date,end_date
        }
    })
    return results
}
export const destroy = async (id) => {
    let results = await prisma.promocoes.delete({
        where: {
            id: Number(id)
        }
    })
    return results
} 
export const update = async (name,value,start_date,end_date,id) => {
    let results = await prisma.promocoes.update({
        where: {
            id: Number(id)
        },
        data: {
            name,value,start_date,end_date
        }
    })
    return results
}
