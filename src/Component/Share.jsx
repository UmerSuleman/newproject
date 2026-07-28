import concentrated from '../assets/concentrated-young-african-american.webp'
const Share = () => {
  return (
    <div className="max-w-full height-full mx-auto bg-blue-500 px-4 py-2 flex justify-between">
      <img src={concentrated} alt="" className='w-80 h-72 rounded-sm ml-40' />
      <div className='mx-5 text-white text'>
        <h1 className='font-extrabold'>We Share what we love the most with Tech Community</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias labore quas natus? Repudiandae tempora autem corporis voluptatem ipsam voluptatibus culpa, cum a inventore animi suscipit odit dolorem. Omnis, dolore aperiam.</p>
        <div className='flex'>
            <div>
                <h2>+45</h2>
                <p>Episodes</p>
            </div>
            <div>
                <h2>+500</h2>
                <p>Lovely Listerners</p>
            </div>
            <div>
                <h2>+5</h2>
                <p>Years Experience</p>
            </div>
        </div>
        <button>Konow More</button>
      </div>
    </div>
  )
}

export default Share
