
import Logo from "./Logo"
const Footer = () => {
  return (
    <div className="max-w-full height-full bg-blue-500  px-4 py-2 grid grid-cols-5 grid-rows-2 justify-between">
        <div className="flex flex-col mt-32 ml-20">
      <Logo/>
      <p className="text-white">Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia nemo, veritatis</p>      
        </div>
        <div className="flex flex-col mt-32 ml-20 text-white text-base/7">
            <h2 className="text-2xl font-semibold ">Enterprise</h2>
            <ul>
                <li><a href="">About Us</a></li>
                <li><a href="">News</a></li>
                <li><a href="">Team</a></li>
                <li><a href="">Solution</a></li>
            </ul>
        </div>
        <div className="flex flex-col mt-32 text-base/7 text-white">
            <h2 className="text-2xl font-semibold ">Resources</h2>
            <ul>
                <li ><a href="">Developer</a></li>
                <li><a href="">Integration</a></li>
                <li><a href="">Pricing</a></li>
            </ul>
        </div>
        <div className="flex flex-col mt-32 text-base/7 text-white">
            <h2 className="text-2xl font-semibold ">Support</h2>
            <ul>
                <li ><a href="">Contact-us</a></li>
                <li><a href="">Licence</a></li>
                <li><a href="">Terms</a></li>
                <li><a href="">FAQ</a></li>
            </ul>
        </div>
        <div className="flex flex-col mt-32 ml-20 text-white text-base/7">
            <h2 className="text-2xl font-semibold ">Enterprise</h2>
            <ul>
                <li><a href="">About Us</a></li>
                <li><a href="">News</a></li>
                <li><a href="">Team</a></li>
                <li><a href="">Solution</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Footer
