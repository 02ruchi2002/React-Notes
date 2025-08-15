import { useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { addUser } from "../redux/Slice/userSlice"
import {useDispatch,useSelector} from 'react-redux'

const Create = () => {
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")

    const {user} = useSelector((state)=>state)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleSubmit = (e) =>{
        e.preventDefault()
        dispatch(addUser({id: user.length + 1,name,email}))
        navigate('/')
    }
    return (
        <div>
            <div>
                <h2>Add New User</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Name</label>
                        <input type="text" onChange={(e)=>setName(e.target.value)} placeholder="enter your name"/>
                    </div>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="text" onChange={(e)=>setEmail(e.target.value)} placeholder="enter your email" />

                    </div>
                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>

    )
}

export default Create