import podCast from '../assets/podCast.webp'
import concentrated from '../assets/concentrated-young-african-american.webp'
const Others = () => {
    return (
        <div className="max-w-full height-full mx-auto bg-[#111A3E] px-4 py-2 grid grid-cols-2 justify-between">
            <div className="flex flex-col ml-24">
                <h1 className=" mb-4 text-white font-extrabold text-2xl">Find out what makes up different from others</h1>
                <p className="text-white w-96 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias labore quas natus? Repudiandae tempora autem corporis voluptatem ipsam voluptatibus</p>
            <div className="border border-gray-500 pl-2 text-white w-96">
                <h2>Last and feasible topics</h2>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing.</p>
            </div>
            <div className="border border-gray-500 pl-2 text-white w-96 my-11">
                <h2>Last and feasible topics</h2>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing.</p>
            </div>
            <div className="border border-gray-500 pl-2 text-white w-96">
                <h2>Last and feasible topics</h2>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing.</p>
            </div>
            <button className="bg-[#00D8A5] w-36 mt-2.5 text-white py-2 rounded-full">Start Listening</button>
            </div>
            <div>
                <img src={concentrated} alt="" className='w-74.5 h-100 border rounded-full'/>
                <img src={podCast} alt="" className='w-24 h-24 rounded-lg relative bottom-28'/>
            </div>
        </div>
    )
}

export default Others
