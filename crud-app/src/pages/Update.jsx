import { useParams } from "react-router-dom"
import {useSelector} from 'react-redux'
import { useState } from "react"


const Update = () =>{
    const {id} = useParams()
    const {user} = useSelector((state)=>state)
    const existingUser = user.filter((f)=>f.id == id)
    const {name,email} = existingUser[0]

     const [uname,setName] = useState(name)
    const [uemail,setEmail] = useState(email)

    const handleUpdate = (e) =>{
         e.preventDefault()
    }

    return(
           <div>
            <div>
                <h2>Update User</h2>
                <form onSubmit={handleUpdate}>
                    <div>
                        <label htmlFor="name">Name</label>
                        <input type="text" placeholder="enter your name"  onChange={(e)=>setName(e.target.value)} value={uname}/>
                    </div>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="text"placeholder="enter your email"  onChange={(e)=>setEmail(e.target.value)} value={uemail} />

                    </div>
                    <button type="submit">Update</button>
                </form>
            </div>
        </div>

    )
}

export default Update