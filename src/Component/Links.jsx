import { Link } from "react-router-dom"
const Links = () => {
  return (
    <div className="flex gap-3 items-center">
      <ul className="flex gap-4 font-semibold font-sans">
        <li><Link to="/channel" className="hover:text-[#00D8A5] duration-300 ease-in-out text-white">Podcasts</Link></li>
        <li><Link to="/blog" className="hover:text-[#00D8A5] duration-300 ease-in-out text-white">Blog</Link></li>
        <li><Link to="/about" className="hover:text-[#00D8A5] duration-300 ease-in-out text-white">About</Link></li>
      </ul>
    </div>
  )
}

export default Links