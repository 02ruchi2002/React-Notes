import { useState } from "react"

const Form = () => {
    const [name,setName] = useState("")
    const [age,setAge] = useState("")
    const [color,setColor] = useState("")
    const [message,setMassage] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
    }
    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input type="text" onChange={(e)=>setName(e.target.value)} value={name}/>
            <br />
             <label htmlFor="age">Age</label>
            <input type="text" onChange={(e)=>setAge(e.target.value)} value={age} />
            <br />
            <select value={color} onChange={(e)=>setColor(e.target.value)}>
                <option value="red">Red</option>
                <option value="black">Black</option>
                <option value="green">Green</option>
            </select>
            <textarea onChange={(e)=>setMassage(e.target.value)} value={message}>Message</textarea>
            <button type="submit">Submit</button>
        </form>
    )
}

export default Form 