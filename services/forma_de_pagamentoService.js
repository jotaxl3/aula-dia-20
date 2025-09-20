import * as forma_de_pagamentoRepository from "../repositories/forma_de_pagamentoRepository.js"

export const index = async () => {
    return await forma_de_pagamentoRepository.index()
}

export const show = async (id) => {
    return await forma_de_pagamentoRepository.show(id)
}

export const create = async (name) => {
    return await forma_de_pagamentoRepository.create(name)
}

export const destroy = async (id) => {
    return await forma_de_pagamentoRepository.destroy(id)
}

export const update = async (name,id) => {
    return await forma_de_pagamentoRepository.update(name,id)
}