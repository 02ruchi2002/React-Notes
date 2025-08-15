import {createSlice} from '@reduxjs/toolkit'
import { UserList } from '../../Const/Data'

const userSlice = createSlice({
    name:"user",
    initialState:UserList,
    reducers:{
        addUser:(state,action)=>{
            // console.log("action",action)
            state.push(action.payload)

        }

    }
})

export const {addUser} = userSlice.actions
export default userSlice.reducer 