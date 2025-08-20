import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { deleteUser } from '../redux/Slice/userSlice'


const Home = () =>{

    const {user} = useSelector((state)=>state)
    const dispatch = useDispatch()

    const handleDelete = (id) =>{
         dispatch(deleteUser({id:id}))
    }

    return(
      <div>
        <h3>crud app with jason server</h3>
        <Link to='/create'>Create + </Link>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>ACTION</th>
                </tr>
            </thead>
            <tbody>
                {
                    user.map((item,index)=>(
                        <tr key={index}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>
                                <Link to={`/update/${item.id}`}>Edit</Link>
                                <button onClick={()=>handleDelete(user.id)}>delete</button>
                            </td>
                        </tr>
                    ))

                }
            </tbody>
        </table>

      </div>
    )
}

export default Home