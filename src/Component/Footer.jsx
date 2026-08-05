
import Logo from "./Logo"
import Rights from "./Rights"
const Footer = () => {
    return (
        <>
        <div className="bg-[#111827] border-t border-gray-700">
            <div className='bg-white/5 h-full w-full'>
            <div className="max-w-7xl mx-auto py-10 px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">

                <div className="flex flex-col col-span-2" >
                    <Logo />
                    <p className="text-white mt-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia nemo, veritatis</p>
                </div>
                <div className="flex flex-col text-white text-base/loose">
                    <h2 className="text-2xl font-semibold mb-5">Enterprise</h2>
                    <ul>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">About Us</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">News</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Team</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Solution</a></li>
                    </ul>
                </div>
                <div className="flex flex-col text-base/loose text-white">
                    <h2 className="text-2xl font-semibold mb-5">Resources</h2>
                    <ul>
                        <li ><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Developer</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Integration</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Pricing</a></li>
                    </ul>
                </div>
                <div className="flex flex-col  text-white text-base/loose">
                    <h2 className="text-2xl font-semibold mb-5">Support</h2>
                    <ul>
                        <li ><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Contact-us</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Licence</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Terms</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">FAQ</a></li>
                    </ul>
                </div>
                <div className="flex flex-col  text-white text-base/loose">
                    <h2 className="text-2xl font-semibold mb-5">Enterprise</h2>
                    <ul>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">About Us</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">News</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Team</a></li>
                        <li><a href="" className="hover:text-[#00D8A5] duration-300 ease-in-out">Solution</a></li>
                    </ul>
                </div>
                 </div>
            </div>
        </div>
        <Rights />
        </>

    )
}

export default Footer
