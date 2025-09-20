import * as estadoRepository from "../repositories/estadoRepository.js"

export const index = async () => {
    return await estadoRepository.index()
}

export const show = async (id) => {
    return await estadoRepository.show(id)
}

export const create = async (nome, preco, estado) => {
    return await estadoRepository.create(nome, preco, estado)
}

export const destroy = async (id) => {
    return await estadoRepository.destroy(id)
}

export const update = async (nome, preco, estado, id) => {
    return await estadoRepository.update(nome, preco, estado, id)
}
