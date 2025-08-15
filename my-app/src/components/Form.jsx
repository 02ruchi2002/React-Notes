
const Form = () => {

    const handleSubmit = (e) =>{
       e.preventDefault()
    }
    return(
       <form onSubmit={handleSubmit}>
         <label htmlFor="name">name</label>
         <input type="text" />
         <br />

         <label htmlFor="name">name</label>
         <input type="text" />
         <br />

         <label htmlFor="name">name</label>
         <input type="text" />
         <br />

         <label htmlFor="name">name</label>
         <input type="text" />
       </form>
    )
}

export default Form