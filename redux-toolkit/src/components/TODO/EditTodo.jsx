import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { editTodo } from "../../redux/slice/todoSlice"

const EditTodo = () => {
    const {todo} = useSelector((state)=>state)
    const {id} = useParams()
    const dispatch = useDispatch()

    const editedObj = todo.find((item)=>item.id == id)
    const {title,description} = editedObj
    const [Utitle,setUtitle] = useState(title)
    const [Udescription,setUdescription] = useState(description)

    const handleSave = (e) =>{
        e.preventDefault()
        dispatch(editTodo({id,Utitle,Udescription}))
    }

    return (
        <form onSubmit={handleSave}>
            <h3>Edit your Todo</h3>
            <div>
                <label htmlFor="title">Title</label>
                <input type="text" onChange={(e) => setUtitle(e.target.value)} value={Utitle}/>
            </div>
            <div>
                <label htmlFor="title">Description</label>
                <input type="text" onChange={(e) => setUdescription(e.target.value)} value={Udescription} />
            </div>
            <button type="submit">Save</button>
        </form>
    )
}

export default EditTodo