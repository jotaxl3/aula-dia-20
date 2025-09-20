import * as pedidosRepository from "../repositories/pedidosRepository.js"


export const index = async () => {
    return await pedidosRepository.index()
}

export const show = async (id) => {
    return await pedidosRepository.show(id)
}

export const create = async (rastreamento) => {
    return await pedidosRepository.create(rastreamento)
}

export const destroy = async (id) => {
    return await pedidosRepository.destroy(id)
}

export const update = async (name,id) => {
    return await pedidosRepository.update(rastreamento,id)
}