import {Routes, Route} from "react-router-dom";
import BlogText from './pages/BlogText.jsx'
import Blog from "./pages/Blog.jsx"
import NotFound from "./pages/NotFound.jsx";

function MainBlog() {
  return (
    <div>
       <Routes>
        <Route path="/" element={<Blog/>} />
        <Route path="/blogs" element={<BlogText/>} />
        <Route path="*" element={<NotFound/>} />
       </Routes>
    </div>
  )
}

export default MainBlog