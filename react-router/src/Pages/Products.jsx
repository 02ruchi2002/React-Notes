import { useState } from "react"
import { useSearchParams } from "react-router-dom"

const products = ["books","clothing","electronics","utensils"]

const Products =  () =>{
    const [category,setCategory] = useState("")

    const handleProductCategory = (e) =>{
         setCategory(e.target.value)
         
    }

    return(
       <div>
        <h3>Products</h3>
        <select onChange={handleProductCategory}>
            <option value="">select option</option>
            {
                products?.map((item,index)=>{
                    return  <option key={index} value={item}>{item}</option>
                })
            }
        </select>

       </div>
    )
}

export default Products