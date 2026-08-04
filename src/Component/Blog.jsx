import podCast from '../assets/podCast.webp'
import { FaPlayCircle } from "react-icons/fa";
const Blog = () => {
    const images = [
            { id: 1, image: podCast, text: 'Start your journey in SEO', time: '24min'},
            { id: 2, image: podCast, text: 'Start your journey in SEO', time: '24min'},
            { id: 3, image: podCast, text: 'Start your journey in SEO', time: '24min'},
            { id: 4, image: podCast, text: 'Start your journey in SEO', time: '24min'},
            { id: 5, image: podCast, text: 'Start your journey in SEO', time: '24min'},
            { id: 6, image: podCast, text: 'Start your journey in SEO', time: '24min'},
            { id: 7, image: podCast, text: 'Start your journey in SEO', time: '24min'},
            { id: 8, image: podCast, text: 'Start your journey in SEO', time: '24min'},
        ]
  return (
    <div className="h-full mx-auto bg-[#111827] px-4 py-6 backdrop-blur-sm overflow-x-hidden">
      <div className="max-w-7xl mx-auto flex flex-col justify-between items-center">
        <h1 className="text-7xl text-white text-center flex justify-center w-screen hover:text-green-950 ease-in-out duration-300 cursor-pointer">My Blog</h1>
        <div className='grid grid-rows-2 grid-cols-4 py-14'>
            {images.map((dynamic) => (
                <div key={dynamic.id} className="p-3 rounded-md shadow-sm cursor-pointer bg-[#111A3E] mx-5 my-10">
                    <div className='rounded-full'>
                        <p className='relative left-40 top-10 bg-green-500 text-white text-center w-24 rounded-full'>{dynamic.time}</p>
                        <img src={dynamic.image} className="w-full rounded-md object-cover" />
                        <p className='text-white font-semibold'>{dynamic.text}</p>
                        <div className='text-white bg-green-500 relative  border border-white py-1 pl-2.5 rounded-full w-48 flex gap-3 mt-2'>
                        <FaPlayCircle  className='relative top-1'/>
                        <p>Play now</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Blog
