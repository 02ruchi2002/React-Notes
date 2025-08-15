import { NavLink, Outlet } from "react-router-dom"

const Navbar = () =>{
    return(
        <div>
            <ul>
                <li><NavLink to='/'>Home</NavLink></li>
                <li><NavLink to='dashboard'>Dashboard</NavLink></li>
                <li><NavLink to='product'>Product</NavLink></li>
            </ul>

        </div>
    )
}

export default Navbar