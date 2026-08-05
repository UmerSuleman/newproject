import Slides from './Slides'

const PodCast = () => {

  return (
    <div className="bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto py-10">
        <div className="flex  justify-between">
        <h1 className=" text-center text-3xl font-bold text-white ">Latest Podcast</h1>
        <button className="bg-[#00D8A5] px-10 py-3 rounded-full text-white font-normal">Explore More</button>
        </div>
        <div className='flex flex-col mt-8'>
          <Slides/>
        </div>
      </div>
    </div>
  )
}

export default PodCast
