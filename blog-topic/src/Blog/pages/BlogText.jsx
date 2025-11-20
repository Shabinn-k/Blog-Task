import { useState, useEffect } from 'react'
import axios from "axios";
import {Link} from "react-router-dom";

function BlogText() {

    const [blogs,setBlogs] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5001/blogs")
        .then((res)=>{
          setBlogs(res.data)})
    },[]);

    const deleteBlog=(id)=>{
      axios.delete(`http://localhost:5001/blogs/${id}`)
       setBlogs(blogs.filter((b) => b.id !== id));
    }
    

  return (
    <div>
        <div className='blFull'>
              <h1 className='th1 text-center'>ALL Blogs</h1>
                {blogs
                .map((item)=>{
                  return(
                    <div key={item.id} className='th2'>
                  <h2 className='text-danger'>{item.title}</h2>
                  <p >{item.text}</p>
                  <button className='btn2 btn btn-outline-danger' onClick={()=>{
                    deleteBlog(item.id)
                  }}>Delete</button>
                  </div>
                  )
                })}
                
            <Link to="/" className='btn3 btn btn-outline-warning' >Go to Lists</Link>
      </div>
    </div>
  )
}


export default BlogText