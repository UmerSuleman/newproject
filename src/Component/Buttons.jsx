import { Link } from "react-router-dom"

const Buttons = () => {
  return (
    <div className="mt-2 px-4 py-2 flex justify-between gap-4">
      <Link
        to="/signin"
        className="bg-blue-500 px-12 py-4 border border-blue-900 rounded-full text-green-900 font-semibold inline-block text-center"
      >
        Sign in
      </Link>
      <Link
        to="/signup"
        className="bg-green-900 px-12 py-4 rounded-full text-white font-semibold inline-block text-center"
      >
        Sign up
      </Link>
    </div>
  )
}

export default Buttons
