import podCast from '../assets/podCast.webp'
import { FaPlayCircle } from "react-icons/fa";
const Videos = () => {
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
        <div className="max-w-full height-full mx-auto bg-blue-500 px-4 py-2 flex flex-col justify-between">
        <div className='flex justify-between'>
        <h1 className='text-white font-extrabold flex justify-center items-center relative top-11'>Popular podCast</h1>
        <button className='bg-green-400 text-white px-6 py-2 rounded-full'>See all</button>
        </div>
        <div className='grid grid-rows-2 grid-cols-4 py-14'>
            {images.map((dynamic) => (
                <div key={dynamic.id} className="p-3 rounded-md shadow-sm cursor-pointer bg-blue-300 mx-10 my-10">
                    <div className='rounded-full'>
                        <p className='relative left-52 top-10 bg-green-500 text-white text-center w-24 rounded-full'>{dynamic.time}</p>
                        <img src={dynamic.image} className="w-full h- rounded-md object-cover" />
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
    )
}

export default Videos
