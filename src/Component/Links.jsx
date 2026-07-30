import { Link } from "react-router-dom"
const Links = () => {
  return (
    <div className="flex gap-3 items-center">
      <ul className="flex gap-4 font-semibold text-white">
        <li><Link to="/podcasts">PodCasts</Link></li>
        <li><Link to="/blog">Blog</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>
    </div>
  )
}

export default Links