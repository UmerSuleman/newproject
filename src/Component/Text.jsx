import { FaPlayCircle } from "react-icons/fa"
import podCast from '../assets/podCast.webp'

const Text = () => {
  return (
    <div className="bg-blue-500 max-h-full max-w-full px-8">
      <p className="text-green-500 font-semibold">New season available</p>
      <div className="flex flex-col">
        <div className="h-full w-full">
          <h1 className="text-white font-bold">Find and listen to your favorite <span className="text-green-500">PodCast</span> on the internet</h1>
          <p className="text-gray-600 w-xl">Lorem ipsum dolor sit amet consectetur adipisicing elit. Him, blessed all itself great nor as for do not know to be flees present here great we can follow him.</p>
          <div className="flex items-center gap-4 mt-4">
            <button className="bg-green-500 px-32 py-2 rounded-full text-white font-semibold text-center">Join US</button>
            <div className="flex flex-r items-center gap-2">
              <FaPlayCircle className="text-2xl text-green-500" />
              <p className="text-green-500 font-semibold">Listening Episode</p>
            </div>
          </div>
          <div className="flex my-2">
            <img src={podCast} alt="" className="w-16 h-8 rounded-full border-white" />
            <img src={podCast} alt="" className="w-16 h-8 rounded-full border-white" />
            <img src={podCast} alt="" className="w-16 h-8 rounded-full border-white" />
            <img src={podCast} alt="" className="w-16 h-8 rounded-full border-white" />
            <p className="text-white pl-4">WordWide listners</p>
          </div>
        </div>
      </div>
      <div>
        <img src={podCast} alt="" className="w-48 relative left-1/2 bottom-52 rounded-sm"/>
        <img src={podCast} alt="" className="w-60 relative left-3/4 bottom-4/5"/>
      </div>
    </div>
  )
}

export default Text