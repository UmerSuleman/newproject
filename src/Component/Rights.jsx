import { FaGithub, FaTwitter } from "react-icons/fa6"
import { Link } from "react-router-dom"

const Rights = () => {
  return (
    <div className="bg-[#0A101D] px-4 py-2">
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
<p className=" text-white  w-full">© 2026 Allrights Reserved Designed By<span className="text-green-500"> Muhammad Umer</span></p>
      <div className="flex gap-3">
        <Link href="https://twitter.com/muhammadumer_1" target="_blank" rel="noopener noreferrer">
        <FaTwitter className="text-white hover:text-[#00D8A5] duration-300 ease-in-out"/>
        </Link>
        <Link to='https://github.com/muhammadumer' target="_blank" rel="noopener noreferrer">
          <FaGithub className="text-white hover:text-[#00D8A5] duration-300 ease-in-out"/>
        </Link>
      </div>
      
      </div>
    </div>
  )
}

export default Rights
