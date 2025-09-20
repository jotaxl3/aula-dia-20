import * as generoRepository from "../repositories/generoRepository.js"


export const index = async () => {
    return await generoRepository.index()
}

export const show = async (id) => {
    return await generoRepository.show(id)
}

export const create = async (name) => {
    return await generoRepository.create(name)
}

export const destroy = async (id) => {
    return await generoRepository.destroy(id)
}

export const update = async (name, id) => {
    return await generoRepository.update(name, id)
}