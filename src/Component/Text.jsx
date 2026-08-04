import { useState } from "react"
import { FaPauseCircle, FaPlayCircle } from "react-icons/fa"
import podCast from '../assets/podCast.webp'
import { Link } from "react-router-dom"

const Text = () => {
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlaying = () => {
    setIsPlaying(prev => !prev)
  }

  return (
    <div className="bg-blue-500 max-h-96 max-w-full px-8 text-base/7">
      <p className="text-green-500 font-semibold">New season available</p>
      <div className="flex flex-col h-full w-full">
        <div className="h-full w-full">
          <h1 className="text-white font-bold h-full">Find and listen to your favorite <span className="text-green-500">PodCast</span> on the internet</h1>
          <p className="text-gray-600 w-xl">Lorem ipsum dolor sit amet consectetur adipisicing elit. Him, blessed all itself great nor as for do not know to be flees present here great we can follow him.</p>
          <div className="flex items-center gap-4 mt-4">
            <Link to="/signup" className="bg-green-500 px-12 py-4 rounded-full text-white font-semibold inline-block text-center">Join Us</Link>
            <div className="flex flex-r items-center gap-2">
              {isPlaying ? (
                <FaPauseCircle className="text-2xl text-green-500 cursor-pointer" onClick={togglePlaying} />
              ) : (
                <FaPlayCircle className="text-2xl text-green-500 cursor-pointer" onClick={togglePlaying} />
              )}
              <p className="text-green-500 font-semibold">Listening Episode</p>
            </div>
          </div>
          <div className="flex my-2">
            <img src={podCast} alt="" className="w-8 h-8 rounded-full border-white" />
            <img src={podCast} alt="" className="w-8 h-8 rounded-full border-white" />
            <img src={podCast} alt="" className="w-8 h-8 rounded-full border-white" />
            <img src={podCast} alt="" className="w-8 h-8 rounded-full border-white" />
            <p className="text-white pl-4">WordWide listners</p>
          </div>
        </div>
      </div>
      <div>
        <img src={podCast} alt="" className="w-48 relative left-1/2 bottom-40 rounded-xl border border-white p-2 bg-black"/>
        <img src={podCast} alt="" className="w-60 relative left-2/3 bottom-125 rounded-2xl h-96 border border-white p-2 bg-black" />
      </div>
    </div>
  )
}

export default Text