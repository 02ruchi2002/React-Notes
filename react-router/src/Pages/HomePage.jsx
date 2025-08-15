import { useContext, useState } from "react";
import { useNavigate } from 'react-router-dom'
import { BlogList } from "../Const";
import { BlogContext } from "../App";
import Navbar from "../components/Navbar";

const HomePage = () => {
    const { blogs} = useContext(BlogContext)

    const navigate = useNavigate()


    const handleBlogDetail = (id) => {
        console.log("id", id)
        navigate(`blog-detail/${id}`)
    }

    const handleCreateBlog = () => {
        navigate('create-blog')
    }

    return (
        <>
            <div>
                <Navbar/>
                <button onClick={handleCreateBlog}>CREAT BLOG</button>
            </div>
            <div>
                {
                    blogs?.map((item, index) => (
                        <div key={index}>
                            <h5> ID : {item.id}</h5>
                            <h4> TITLE: {item.title}</h4>
                            <p> CONTENT: {item.content}</p>
                            <button onClick={() => handleBlogDetail(item.id)}>VIEW BLOG DETAIL</button>
                        </div>
                    ))
                }
            </div>

        </>
    )
}

export default HomePage