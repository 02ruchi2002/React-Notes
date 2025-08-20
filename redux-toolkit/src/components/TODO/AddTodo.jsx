import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo } from "../../redux/slice/todoSlice"
import { useNavigate } from "react-router-dom"

const AddTodo = () => {
    const [title,setTitle] = useState("")
    const [description,setDescription] = useState("")
    const {todo} = useSelector((state)=>state)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleSubmit = (e) =>{
        e.preventDefault()
        dispatch(addTodo({id:todo.length+1,title,description}))
        navigate('todo')
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="title">Title</label>
                <input type="text" onChange={(e)=>setTitle(e.target.value)} />
            </div>
            <div>
                <label htmlFor="title">Description</label>
                <input type="text" onChange={(e)=>setDescription(e.target.value)} />
            </div>
            <button type="submit">Add</button>

        </form>
    )
}

export default AddTodo