import * as marcaRepository from "../repositories/marcaRepository.js"


export const index = async () => {
    return await marcaRepository.index()
}

export const show = async (id) => {
    return await marcaRepository.show(id)
}

export const create = async (name) => {
    return await marcaRepository.create(name)
}

export const destroy = async (id) => {
    return await marcaRepository.destroy(id)
}

export const update = async (name,id) => {
    return await marcaRepository.update(name,id)
}