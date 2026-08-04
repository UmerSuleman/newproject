import { FaPlayCircle } from 'react-icons/fa'
import sidebiew from '../assets/sidebiew.webp'
import podCast from '../assets/podCast.webp'
const Slides = () => {
  return (
  <div className='flex w-full h-full justify-center overflow-hidden'>
    <div className='h-full w-full'>
      <div className='ml-16'>
        <p className='bg-green-500 w-20 relative left-56 top-8 text-center text-white rounded-full'>23min</p>
        <div>
          <img src={sidebiew} alt="" className='w-80 h-52 rounded-lg'/>
          <div className='text-white w-96 h-20 relative bottom-20 rounded-lg'>
            <p className='w-80 h-52 text-clip relative bottom-5'>How to hack a website with Html in a simple way</p>
          </div>
          <div className='text-white bg-green-500 relative  border border-white py-1 pl-2.5 rounded-full w-48 flex gap-3 bottom-32 ml'>
            <FaPlayCircle  className='relative'/>
            <p>Play now</p>
          </div>
        </div>
      </div>
    </div>
    <div className='w-full h-full'>
      <div>
        <p className='bg-green-500 w-20 relative left-56 top-8 text-center text-white rounded-full'>1h:23min</p>
        <div>
          <img src={podCast} alt="" className='w-80 h-52 rounded-lg'/>
          <div className='text-white w-96 h-20 relative bottom-20 rounded-lg'>
            <p className='w-80 h-52 text-clip relative bottom-5'>5 principals you must know for writing clear code</p>
          </div>
          <div className='text-white bg-green-500 relative  border border-white py-1 pl-2.5 rounded-full w-48 flex gap-3 bottom-32 ml'>
            <FaPlayCircle  className='relative'/>
            <p>Play now</p>
          </div>
        </div>
      </div>
    </div>
    <div className='w-full h-full'>
      <div>
        <p className='bg-green-500 w-20 relative left-56 top-8 text-center text-white rounded-full'>23min</p>
        <div>
          <img src={sidebiew} alt="" className='w-80 h-52 rounded-lg'/>
          <div className='text-white w-96 h-20 relative bottom-20 rounded-lg'>
            <p className='w-80 h-52 text-clip relative bottom-5'>Make you website request more secure than you could think</p>
          </div>
          <div className='text-white bg-green-500 relative  border border-white py-1 pl-2.5 rounded-full w-48 flex gap-3 bottom-32 ml'>
            <FaPlayCircle  className='relative'/>
            <p>Play now</p>
          </div>
        </div>
      </div>
    </div>
    <div className='w-full h-full'>
      <div>
        <p className='bg-green-500 w-20 relative left-56 top-8 text-center text-white rounded-full'>23min</p>
        <div>
          <img src={sidebiew} alt="" className='w-80 h-52 rounded-lg'/>
          <div className='text-white w-96 h-20 relative bottom-20 rounded-lg'>
            <p className='w-80 h-52 text-clip relative bottom-5'>How to get started with desktop development</p>
          </div>
          <div className='text-white bg-green-500 relative  border border-white py-1 pl-2.5 rounded-full w-48 flex gap-3 bottom-32 ml'>
            <FaPlayCircle  className='relative'/>
            <p>Play now</p>
          </div>
        </div>
      </div>
    </div>
</div>
  )
}

export default Slides
