import { useState } from 'react'
import axios from "axios";
import {Link} from "react-router-dom";

function Blog() {

    const [title,setTitle] = useState("");
    const [text,setText] = useState("");

    const addBtn=async()=>{
      
      if(!title || !text){
        alert("Yo, dont be oversmart !")
        return;
      }

      await axios.post("http://localhost:5001/blogs",{
        title:title,
        text:text
      })

      alert("It was a nice Blog !")
      setTitle("");
      setText("");
    }

  return (
    <div>
        <div className='Bfull'>
            <h1 className='text-center'>BLOG</h1><br/>
            <input 
            type="text" 
            className='t1 border-primary'
            placeholder='Title'
            value={title}
            onChange={(e)=>setTitle(e.target.value)}/> 
            <br/><br/>
            
            <textarea 
            className='t2 border-primary'
            value={text}
            onChange={(e)=>setText(e.target.value)}/>
              <br /><br/>
            <button className='btn1 btn btn-outline-primary' onClick={addBtn}>Add</button>
            <Link to="/blogs" className='btn1 btn btn-outline-success' >Go to Lists</Link>

        </div>

     </div>
  )
}

export default Blog