import { useState } from "react"

const Form = () =>{
    const [title,setTitle] = useState("")

    const handleAdd = (e) => {
       e.preventDefault()
       
    }
    return(
        <form onSubmit={handleAdd}>
             <label htmlFor="title">Title</label>
             <input type="text" onChange={(e)=>setTitle(e.target.value)} />
             <button type="submit">Add</button>
        </form>
    )
}

export default Form 