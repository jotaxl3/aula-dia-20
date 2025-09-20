import * as promocoesRepository from "../repositories/promocoesRepository.js"


export const index = async () => {
    return await promocoesRepository.index()
}
export const show = async (id) => {
    return await promocoesRepository.show(id)
}
export const create = async (name,value,start_date,end_date) => {
    return await promocoesRepository.create(name,value,start_date,end_date)
}
export const destroy = async (id) => {
    return await promocoesRepository.destroy(id)
}
export const update = async (name,value,start_date,end_date,id) => {
    return await promocoesRepository.update(name,value,start_date,end_date,id)
}