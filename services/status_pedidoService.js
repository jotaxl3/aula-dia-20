import * as status_pedidoRepository from "../repositories/status_pedidoRepository.js"

export const index = async () => {
    return await status_pedidoRepository.index()
}

export const show = async (id) => {
    return await status_pedidoRepository.show(id)
}

export const create = async (nome) => {
    return await status_pedidoRepository.create(nome)
}

export const destroy = async (id) => {
    return await status_pedidoRepository.destroy(id)
}

export const update = async (nome,id) => {
    return await status_pedidoRepository.update(nome,id)
}