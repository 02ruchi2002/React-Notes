import { createSlice } from "@reduxjs/toolkit";
import { TodoData } from "../../const/TodoData";

const todoSlice = createSlice({
    name: "todo",
    initialState: TodoData,
    reducers: {
        addTodo: (state, action) => {
            // console.log("add-action",action)
            const { id, title, description } = action.payload
            state.push({ id, title, description })
        },
        editTodo: (state, action) => {
           const {id,Utitle,Udescription} = action.payload
           let uu = state.find((item)=>item.id == id)
           uu.title = Utitle
           uu.description = Udescription
        },
        deleteTodo: (state, action) => {
            const { id } = action.payload
            let index = state.findIndex((item)=>item.id == id)
            if(index !== -1){
              state.splice(index,1)
            }
        }

    }
})

export const { addTodo, editTodo, deleteTodo } = todoSlice.actions
export default todoSlice.reducer



/*

deleteTodo: (state, action) => {
    const { id } = action.payload;
    const index = state.findIndex(user => user.id === id);
    if (index !== -1) {
        state.splice(index, 1);
    }
}

*/