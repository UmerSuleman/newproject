import { useState } from "react"
import podCast from '../assets/podCast.webp'
import { Link } from "react-router-dom"
import { IoPauseCircleOutline, IoPlayCircleOutline } from "react-icons/io5"

const Text = () => {
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlaying = () => {
    setIsPlaying(prev => !prev)
  }

  return (
    <div className=" backdrop-blur-sm bg-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-start items-center h-full  py-8">
          <div className="">
            <div className="flex flex-col gap-8">
              <p className="text-[#00D8A5] font-semibold">New season available</p>
              <h1 className="text-white font-bold text-6xl">Find and listen to<br /> your favorite<br /> <span className="text-[#00D8A5]">PodCast</span> on the <br />internet</h1>
              <p className="text-gray-300 w-xl">Lorem ipsum dolor sit amet consectetur adipisicing elit. Him, blessed all itself great nor as for do not know to be flees present here great we can follow him.</p>
            </div>
            <div className="flex items-center gap-8 mt-8">
              <Link to="/signup" className="bg-[#00D8A5] px-6 py-3 rounded-full text-white font-semibold inline-block text-center">Join Us</Link>
              <div className="flex flex-r items-center gap-2">
                {isPlaying ? (
                  <IoPlayCircleOutline className="text-2xl text-[#00D8A5] cursor-pointer" onClick={togglePlaying} />
                ) : (
                  <IoPauseCircleOutline className="text-2xl text-[#00D8A5] cursor-pointer" onClick={togglePlaying} />
                )}
                <p className="text-[#00D8A5] font-semibold">Listening Episode</p>
              </div>
            </div>
            <div className="flex my-8">
              <div className="flex items-center">
              <img src={podCast} alt="" className="relative h-8 w-8 rounded-full border border-gray-100 object-cover" />
              <img src={podCast} alt="" className="relative -left-2 h-8 w-8 border border-gray-100 rounded-full object-cover z-10" />
              <img src={podCast} alt="" className="relative -left-4 h-8 w-8 border border-gray-100 rounded-full object-cover z-10" />
              <img src={podCast} alt="" className="relative -left-6 h-8 w-8 border border-gray-100 rounded-full object-cover z-10" />
              <p className="relative -left-8 h-8 w-8 border border-gray-100 rounded-full object-cover z-10 text-xs bg-[#462C64] text-white" >
                <span className="flex items-center justify-center h-full w-full">+300</span>
                </p>
              </div>
              <p className="text-white">WordWide listners</p>
            </div>
          </div>
          <div className="flex justify-end gap-2 items-center h-full w-full">
            
             <img src={podCast} alt="" className="h-96 w-50 object-cover border-4 border-gray-900 rounded-2xl "/>
        <img src={podCast} alt="" className="w-66 h-125 object-cover border-4 border-gray-900 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Text