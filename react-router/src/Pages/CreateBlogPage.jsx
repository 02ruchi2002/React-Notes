import { useContext, useState } from "react"
import { useNavigate } from 'react-router-dom'
import { BlogContext } from "../App"

const CreateBlogPage = () => {
    const [blogTitle, setBlogTitle] = useState("")
    const [blogContent, setBlogContent] = useState("")
    const { blogs, setBlogs } = useContext(BlogContext)

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        navigate('/')
        setBlogs([...blogs,{id:blogs.length+1,title:blogTitle,content:blogContent}])
    }
    return (
        <>
            <h3>Create Blog</h3>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label>
                <input type="text" onChange={(e) => setBlogTitle(e.target.value)} value={blogTitle} />
                <br />
                <label htmlFor="content">Content</label>
                <input type="text" onChange={(e) => setBlogContent(e.target.value)} value={blogContent} />
                <button type="submit">Add Blog</button>
            </form>
        </>

    )
}

export default CreateBlogPage