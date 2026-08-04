
import Logo from "./Logo"
const Footer = () => {
  return (
    <div className="max-w-full h-80 bg-[#111A3E] pt-2 grid grid-cols-5 grid-rows-2 justify-between">
        <div className="flex flex-col mt-32 ml-20">
      <Logo/>
      <p className="text-white mt-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia nemo, veritatis</p>      
        </div>
        <div className="flex flex-col mt-32 ml-20 text-white text-base/7">
            <h2 className="text-2xl font-semibold ">Enterprise</h2>
            <ul>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">About Us</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">News</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Team</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Solution</a></li>
            </ul>
        </div>
        <div className="flex flex-col mt-32 text-base/7 text-white">
            <h2 className="text-2xl font-semibold ">Resources</h2>
            <ul>
                <li ><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Developer</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Integration</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Pricing</a></li>
            </ul>
        </div>
        <div className="flex flex-col mt-32 text-base/7 text-white">
            <h2 className="text-2xl font-semibold ">Support</h2>
            <ul>
                <li ><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Contact-us</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Licence</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Terms</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">FAQ</a></li>
            </ul>
        </div>
        <div className="flex flex-col mt-32 text-white text-base/7">
            <h2 className="text-2xl font-semibold ">Enterprise</h2>
            <ul>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">About Us</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">News</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Team</a></li>
                <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Solution</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Footer
