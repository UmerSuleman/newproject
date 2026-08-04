import { Route, Routes } from "react-router-dom"
import Signin from "./Component/Signin"
import Signup from "./Component/Signup"
import About from "./Component/About"
import Main from "./Pages/Main"

const Routers = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Main/>}
      />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
    </Routes>
  )
}

export default Routers
