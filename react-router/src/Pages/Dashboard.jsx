import { Outlet } from "react-router-dom"

const Dashboard = () =>{
    return(
        <>
        <h3>Dashboard</h3>
         <Outlet context={{user:"Ruchi"}}/>
        </>
    )
}

export default Dashboard