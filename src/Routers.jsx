import { Route, Routes } from "react-router-dom"
import Signin from "./Component/Signin"
import Signup from "./Component/Signup"
import About from "./Component/About"
import Main from "./Pages/Main"
import Blog from "./Component/Blog"
import Channel from "./Component/Channel"
const Routers = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Main/>}
      />
      <Route path="/channel" element={<Channel/>}/>
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
      <Route path="/blog" element={<Blog/>}/>
    </Routes>
  )
}

export default Routers
