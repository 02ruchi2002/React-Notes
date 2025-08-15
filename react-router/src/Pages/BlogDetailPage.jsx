import { useNavigate,useParams } from 'react-router-dom'
import { BlogList } from '../Const'
import { useEffect, useState } from 'react'

const BlogDetailPage = () => {

    const [blogDetail,setBlogDetail] = useState({})

    const navigate = useNavigate()

    const params = useParams()

    const handleBack = () => {
        navigate(-1)
    }

    useEffect(()=>{
        let filterd = BlogList.find((item)=>item.id == params.id)
        console.log(filterd)
        setBlogDetail(filterd)

    },[])



    return (
        <>
            <h1>Blog Detail</h1>
            <div>
                {
                        <div>
                            <h3>id : {blogDetail.id} </h3>
                            <h3>title : {blogDetail.title}</h3>
                            <h3>content  : {blogDetail.content} </h3>
                        </div>
                
                }
            </div>

            <button onClick={handleBack}>Back</button>
        </>
    )
}

export default BlogDetailPage

