import { useState } from "react"
import Child from "./Child"
import Navbar from "../components/Navbar"

const HomePage = () => {
    const [name,setName] = useState("ruchi")

    const handleClick = () => {
        alert("button clicked")
    }
     return(
        <>
        <Navbar/>
        <button type="button" onClick={handleClick}>click me</button>
          <Child/>
        </>
     )
}

export default HomePage