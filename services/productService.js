import * as productRepository from "../repositories/productRepository.js"

export const index = async () => {
    return await productRepository.index()
}

export const show = async (id) => {
    return await productRepository.show(id)
}

export const create = async (name,value,size) => {
    return await productRepository.create(name,value,size)
}

export const destroy = async (id) => {
    return await productRepository.destroy(id)
}

export const update = async (name, value, size, id) => {
    return await productRepository.update(name,value,size,id)
}

