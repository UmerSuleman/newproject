import concentrated from '../assets/concentrated-young-african-american.webp'
const Share = () => {
  return (
    <div className="bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto py-10">
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 items-center'>
          <div className=''>
            <img src={concentrated} alt="" className='object-cover rounded-3xl' />
          </div>
          <div className=' text-white flex flex-col gap-8'>
            <h1 className='font-extrabold text-3xl'>We Share what we love the most with Tech Community</h1>
            <p className='text-gray-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias labore quas natus? Repudiandae tempora autem corporis voluptatem ipsam voluptatibus culpa, cum a inventore animi suscipit odit dolorem. Omnis, dolore aperiam.</p>
            <div className='flex gap-5 '>
              <div className='bg-[#111A3E] text-center px-12 py-4 rounded-lg border border-white/10'>
                <h2 className='font-bold text-3xl'>+ 45</h2>
                <p className='text-gray-300 text-md'>Episodes</p>
              </div>
              <div className='bg-[#111A3E] text-center px-8 py-4 rounded-lg border border-white/10'>
                <h2 className='font-bold text-3xl'>+ 500</h2>
                <p className='text-gray-300 text-md'>Lovely Listerners</p>
              </div>
              <div className='bg-[#111A3E] text-center px-8 py-4 rounded-lg border border-white/10'>
                <h2 className='font-bold text-3xl'>+ 5</h2>
                <p className='text-gray-300 text-md'>Years Experience</p>
              </div>
            </div>
            <div>
            <button className='bg-[#00D8A5] px-8 py-3 rounded-full hover:scale-105 duration-300 ease-in-out'>Know More</button>
            </div>
          </div>
        </div>
      </div>


    </div>
  )
}

export default Share
