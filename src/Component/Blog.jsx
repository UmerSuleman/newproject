import { IoPlay } from 'react-icons/io5';
import podCast from '../assets/podCast.webp'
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
        <h1 className="text-4xl text-white text-center flex justify-center w-screen cursor-pointer mb-6">My Blog</h1>
       <div className=" bg-white/5 backdrop-blur-sm">
                   <div className='max-w-7xl mx-auto py-10'>
                   <div className='grid grid-rows-2 gap-3 grid-cols-4 pt-10'>
                       {images.map((dynamic) => (
                           <div key={dynamic.id} className="p-1 relative rounded-xl shadow-sm cursor-pointer bg-[#111A3E] border border-white/10">
                               <div className='absolute top-2 right-2'>
                                   <p className=' bg-green-500 text-white px-3 py-1 text-center rounded-full'>{dynamic.time}</p>
                               </div>
                                   <img src={dynamic.image} className="w-full h-52 rounded-xl object-cover" />
                                   <div className='p-3'>
                                   <p className='text-white font-semibold text-xl'>{dynamic.text}</p>
                                   <div className='text-white w-fit bg-[#00D8A5] px-3 py-2 border border-white  rounded-full flex items-center gap-4 mt-3'>
                                       <IoPlay className='' />
                                       <p>Play now</p>
                                   </div>
                                   </div>
                           </div>
                       ))}
                   </div>
                   </div>
       
               </div>
      </div>
    </div>
  )
}

export default Blog
