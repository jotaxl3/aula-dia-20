import * as categoryRepository from "../repositories/categoryRepository.js"


export const index = async () => {
    return await categoryRepository.index()
}

export const show = async (id) => {
    return await categoryRepository.show(id)
}

export const create = async (name) => {
    return await categoryRepository.create(name)
}

export const destroy = async (id) => {
    return await categoryRepository.destroy(id)
}

export const update = async (name,id) => {
    return await categoryRepository.update(name,id)
}