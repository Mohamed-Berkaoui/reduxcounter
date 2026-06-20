import { DEC, INC } from "./types"

export function incCount(param){
    return { type: INC,payload:param }
}

export function decCount(){
    return {type:DEC}
}