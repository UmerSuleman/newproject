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



  

function App() {
  return (
    <>
    <Routes>
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
    <Header/>
    <Text/>
    <Videos/>
    <PodCast/>
    <Share/>
    <Others/>
    <Form/>
    <Footer/>
    <Rights/>
    </>
  )
}

export default App
