import { Link } from "react-router-dom"

const Home = () =>{
    return(
        <>
        <div>
            <Link to='counter'>Counter</Link>
            <br />
            <Link to='todo'>Todo</Link>
        </div>
        </>
    )
}

export default Home