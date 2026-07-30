import { Route, Routes } from "react-router-dom"
import Signin from "./Component/Signin"
import Signup from "./Component/Signup"
import About from "./Component/About"
import Text from "./Component/Text"
import PodCast from "./Component/PodCast"
import Videos from "./Component/Videos"
import Share from "./Component/Share"
import Others from "./Component/Others"
import Form from "./Component/Form"
import Footer from "./Component/Footer"
import Rights from "./Component/Rights"

const Routers = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Text />
            <PodCast />
            <Videos />
            <Share />
            <Others />
            <Form />
            <Footer />
            <Rights />
          </>
        }
      />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
    </Routes>
  )
}

export default Routers
