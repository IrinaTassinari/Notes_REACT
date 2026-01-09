import { ADD_NOTE, UPDATE_NOTE, DELETE_NOTE } from "../actions/noteActions";

const initialState = []

const noteReducer = (state = initialState, action) => {
    switch(action.type) {
        case ADD_NOTE: 
            return [...state, action.payload];
        case UPDATE_NOTE:
            return state.map((note)=>  // map возвр новый массив  
                note.id === action.payload.id ? action.payload.note : note
                // eсли id изменен записи совпадает с id записи которую мы храним в сост-ии , то обновлен запись заменяет старую и попадает в нов массив
        )
        case DELETE_NOTE:
            return state.filter((note) =>  note.id !== action.payload  
            )
        default:
            return state
    }
}

export  default noteReducer