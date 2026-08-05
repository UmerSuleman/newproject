import sidebiew from '../assets/sidebiew.webp'
import podCast from '../assets/podCast.webp'
import { FaCirclePlay } from 'react-icons/fa6'
const Channel = () => {
    const images = [
        {
          id: 1,
          image: sidebiew,
          flag:'10 min',
          description: 'How to hack a website with Html in a simple way',
        },
        {
          id: 2,
          image: podCast,
          flag:'15 min',
          description: '5 principals you must know for writing clear code',
        },
        {
          id: 3,
          image: sidebiew,
          flag:'20 min',
          description: 'Make you website request more secure than you could think',
        },
        {
          id: 4,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 5,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 6,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 7,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 8,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 9,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 10,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 11,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 12,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 13,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 14,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 15,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
        {
          id: 16,
          image: sidebiew,
          flag:'25 min',
          description: 'How to get started with desktop development',
        },
      ]
  return (
    <div className=" ml-auto bpr bg-[#111827] px-4 py-6 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col justify-between items-center">
        <h1 className="text-4xl text-white text-center flex justify-center w-screen cursor-pointer">My Channel</h1>
      <div className='flex w-full h-full justify-center gap-4 items-center overflow-hidden mt-10 '>
            <div className='grid grid-cols-4 grid-rows-4 gap-6'>
      {
        images.map((item) => (
          <div key={item.id} className='flex flex-col h-64 w-80 overflow-hidden rounded-lg relative'>
            <div>
              <p className='bg-[#00D8A5] text-white px-2 py-1 rounded-full absolute top-2 right-2'>{item.flag}</p>
            </div>
            <img src={item.image} className='w-full aspect-square object-cover rounded-2xl' />
            <div className='text-white relative bottom-37 bg-white/5 backdrop-blur-sm px-2 pt-2 gap-2'>
              <p className='pl-1.5'>{item.description}</p>
              <div className='flex items-center gap-2 mt-2 ml-1 border border-white/10 w-fit rounded-full px-1 mb-96s'>
 <FaCirclePlay className='bg-[#00D8A5] text-white rounded-full w-4 h-4 items-center cursor-pointer' />
              <p className='text-white '>Play Now</p>
              </div>
            </div>   
          </div>
        ))
      }
            </div>
          </div>
      </div>
    </div>
  )
}

export default Channel
