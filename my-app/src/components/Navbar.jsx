import { Link } from "react-router-dom"
import { NavItem } from "./Constant/Const"

const Navbar = () => {

    return(
        <div>
        <ul className=" flex justify-evenly bg-blue-800 ">
          {
            NavItem.map((item,index)=>(<li key={index} className=" border-gray-500 rounded px-5 py-2 hover:bg-pink-600 text-white "><Link to={item.path}>{item.label}</Link></li>))
          }
        </ul>
        </div>
    )
}

export default Navbar