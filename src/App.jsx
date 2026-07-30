import './App.css'
import { Routes, Route } from 'react-router-dom'
import Form from './Component/Form'
import Header from './Component/Header'
import Others from './Component/Others'
import PodCast from './Component/PodCast'
import Share from './Component/Share'
import Signin from './Component/Signin'
import Text from './Component/Text'
import Videos from './Component/Videos'
import Footer from './Component/Footer'
import Rights from './Component/Rights'
import Signup from './Component/Signup'

const Home = () => (
  <>
    <Header />
    <Text />
    <PodCast />
    <Videos />
    <Share />
    <Others />
    <Form />
    <Footer />
    <Rights />
  </>
)

  

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/signin"
        element={
          <>
            <Header />
            <Signin />
            <Footer />
            <Rights />
          </>
        }
      />
    </Routes>
  )
}

export default App
