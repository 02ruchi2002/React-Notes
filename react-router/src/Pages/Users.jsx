import { useOutletContext } from "react-router-dom"

const Users = () =>{
    const {user} = useOutletContext()
    return(
        <>
        <h1>Hello, {user} </h1>
        </>
    )
}

export default Users