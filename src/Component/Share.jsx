import concentrated from '../assets/concentrated-young-african-american.webp'
const Share = () => {
  return (
    <div className="max-w-full height-full mx-auto bg-[#111A3E] px-4 py-12 flex justify-between">
      <img src={concentrated} alt="" className='w-3xl h-80 object-cover rounded-sm ml-40' />
      <div className='mx-5 text-white text h-2xl'>
        <h1 className='font-extrabold text-3xl'>We Share what we love the most with Tech Community</h1>
        <p className='text-gray-500 w-96'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias labore quas natus? Repudiandae tempora autem corporis voluptatem ipsam voluptatibus culpa, cum a inventore animi suscipit odit dolorem. Omnis, dolore aperiam.</p>
        <div className='flex gap-5 relative top-10'>
            <div className='bg-[#111A3E] text-center px-10 py-2 rounded-sm'>
                <h2>+45</h2>
                <p>Episodes</p>
            </div>
            <div className='bg-[#111A3E] text-center px-10 py-2 rounded-sm'>
                <h2>+500</h2>
                <p>Lovely Listerners</p>
            </div>
            <div className='bg-[#111A3E] text-center px-10 py-2 rounded-sm'>
                <h2>+5</h2>
                <p>Years Experience</p>
            </div>
        </div>
        <button className='bg-[#00D8A5] px-8 my-6 rounded-full relative top-10'>Know More</button>
      </div>
    </div>
  )
}

export default Share
