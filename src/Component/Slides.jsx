import sidebiew from '../assets/sidebiew.webp'
import podCast from '../assets/podCast.webp'
import { FaPlayCircle } from "react-icons/fa";

const Slides = () => {
  const images = [
    { id: 1, image: sidebiew, text: 'How to hack a website with Html in a simple way', time: '24min' },
    { id: 2, image: podCast, text: '5 principals you must know for writing clear code', time: '24min'},
    { id: 3, image: sidebiew, text: 'Make you website request more secure than you could think', time: '24min'},
    { id: 4, image: sidebiew, text: 'How to get started with desktop development', time: '24min'},
  ]

  return (
    <div className="bg-blue-500 max-h-full max-w-full flex  justify-between gap-4 p-4">
      {images.map((dynamic) => (
        <div key={dynamic.id} className="p-3 rounded-md shadow-sm cursor-pointer">
          <img src={dynamic.image} className="w-full h-full rounded-md object-cover"/>
          <p className='text-white relative bottom-20 left-2'>{dynamic.text}</p>
          <div className='text-green-500 relative bottom-20 left-4 border border-white py-1 pl-2.5 rounded-full w-48 flex gap-3'>
            <FaPlayCircle />
            <p>Play now</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Slides
