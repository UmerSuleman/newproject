import { Link } from "react-router-dom"

const Buttons = () => {
  return (
    <div className="mt-2 px-4 py-2 flex justify-between gap-4">
      <Link
        to="/signin"
        className="bg-green-300 px-12 py-4 rounded-full text-green-900 font-semibold inline-block text-center"
      >
        Sign in
      </Link>
      <button type="button" className="bg-green-500 px-12 py-4 rounded-full text-white font-semibold">
        Join US
      </button>
    </div>
  )
}

export default Buttons
