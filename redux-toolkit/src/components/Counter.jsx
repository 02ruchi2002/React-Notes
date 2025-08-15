import { useDispatch, useSelector } from "react-redux"
import { decrement, increment, incrementByAmount } from "../redux/slice/counterSlice"

const Counter = () =>{
     const {value} = useSelector((state)=>state.counter)
    const dispatch = useDispatch()
    return(
        <>
        <h3>Count:{value} </h3>
        <button onClick={()=>dispatch(increment())}>+1</button>
        <button onClick={()=>dispatch(decrement())}>-1</button>
        <button onClick={()=>dispatch(incrementByAmount(5))}>+5</button>
        </>
    )
}

export default Counter