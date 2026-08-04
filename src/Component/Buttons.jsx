import { Link } from "react-router-dom"

const Buttons = () => {
  return (
    <div className="flex justify-between gap-4">
      <Link
        to="/signin"
        className="bg-white/5 hover:scale-105 ease-in-out duration-300 px-6 py-3 rounded-full text-[#00D8A5] font-normal "
      >
        Sign
      </Link>
      <Link
        to="/signup"
        className="bg-[#00D8A5] hover:scale-105 ease-in-out duration-300 px-6 py-3 rounded-full text-white font-normal"
      >
        Join Us
      </Link>
    </div>
  )
}

export default Buttons
