import { useEffect, useState } from "react"

const UserDataPage = () => {
    const [userData, setUserData] = useState([])

    const fetchUser = async() => {
        let response = await fetch('https://jsonplaceholder.typicode.com/users') 
        let data = await response.json()
        setUserData(data)
    }

    useEffect(()=>{
        fetchUser()
    },[])

    const handleEdit = (id) => {
    
    }

    const handleDelete = (id) => {
      let filterd = userData.filter((item)=>item.id != id)
      setUserData(filterd)
    }

    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>email</th>
                        <th>company name</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        userData.map((item,index) => (
                            <tr key={index}>
                                <td>{item.id}</td>
                                <td>{item.username}</td>
                                <td>{item.email}</td>
                                <td>{item.company.name}</td>
                            <button onClick={()=>handleEdit(item.id)}>Edit</button>
                            <button onClick={()=>handleDelete(item.id)}>Delete</button>
                            </tr>
                        ))
                    }

                </tbody>
            </table>
        </>
    )
}

export default UserDataPage