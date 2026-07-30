import podCast from '../assets/podCast.webp'
import concentrated from '../assets/concentrated-young-african-american.webp'
const Others = () => {
    return (
        <div className="max-w-full height-full mx-auto bg-blue-500 px-4 py-2 grid grid-cols-2 justify-between">
            <div className="flex flex-col ml-24">
                <h1 className="mx-10 text-white font-extrabold">Find out what makes up different from others</h1>
                <p className="text-gray-500 w-96">Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias labore quas natus? Repudiandae tempora autem corporis voluptatem ipsam voluptatibus</p>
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
            <button className="bg-green-700 w-36 mt-2.5 text-white py-2 rounded-full">Start Listening</button>
            </div>
            <div>
                <div className=''>
                <img src={concentrated} alt="" className=''/>
                </div>
                <img src={podCast} alt="" className='w-24 h-24 rounded-lg relative bottom-28'/>
            </div>
        </div>
    )
}

export default Others
