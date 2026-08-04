import { FaGithub, FaTwitter } from "react-icons/fa6"
import { Link } from "react-router-dom"

const Rights = () => {
  return (
    <div className="bg-[#111A3E] px-4 py-2 flex justify-between">
      <p className="text-center text-white flex justify-center w-full">© 2026 Allrights Reserved. Designed By<span className="text-green-500"> Muhammad Umer</span></p>
      <div className="flex gap-3">
        <Link href="https://twitter.com/muhammadumer_1" target="_blank" rel="noopener noreferrer">
        <FaTwitter className="text-white hover:text-[#00D8A5] duration-300 ease-in-out"/>
        </Link>
        <Link to={'https://github.com/muhammadumer'} target="_blank" rel="noopener noreferrer">
          <FaGithub className="text-white hover:text-[#00D8A5] duration-300 ease-in-out"/>
        </Link>
      </div>
    </div>
  )
}

export default Rights
