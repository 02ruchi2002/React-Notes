import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { deleteTodo } from "../../redux/slice/todoSlice"

const Todo = () => {
    const { todo } = useSelector((state) => state)
    const dispatch = useDispatch()

    console.log("todo",todo)

    const handleDelete = (id) => {
        console.log("inside delete handler")
        console.log("id =>",id)
        dispatch(deleteTodo(id))
    }

    return (
        <div>
            <h3>Your Todo's</h3>
            <Link to='/add'>Add Todo</Link>
            <div>
                {
                    todo?.map((item, index) => (
                        <div key={index}>
                            <br />
                            <div>{item.id}</div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <Link to={`edit/${item.id}`}>Edit</Link>
                            <button onClick={() => handleDelete(item.id)}>delete</button>
                        </div>
                    ))

                }
            </div>
        </div>
    )
}

export default Todo