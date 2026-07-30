import Slides from './Slides'

const PodCast = () => {

  return (
    <div className="bg-blue-500 max-h-full max-w-full flex  justify-between pt-10 flex-col">
        <h1 className="ml-44 text-center relative right-3/6 font-extrabold text-white top-10">Latest Podcast</h1>
        <button className="bg-green-500 px-12 py-4 w-72 rounded-full relative left-3/6 text-white font-semibold ml-96">Explore More</button>
        <div className='flex flex-col'>
          <Slides/>
        </div>
    </div>
  )
}

export default PodCast
