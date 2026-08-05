import podCast from '../assets/podCast.webp'
import concentrated from '../assets/concentrated-young-african-american.webp'
const Others = () => {
    return (
        <div className="bg-white/5 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex gap-6 flex-col">
                        <h1 className=" text-white font-bold text-3xl">Find out what makes up different from others</h1>
                        <p className="text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias labore quas natus? Repudiandae tempora autem corporis voluptatem ipsam voluptatibus</p>
                        <div className='flex flex-col gap-4'>
                        <div className="border border-white/10 p-4 text-white rounded-xl shadow-sm">
                            <h2 className="text-lg font-semibold">Last and feasible topics</h2>
                            <p className='text-gray-300'>Lorem, ipsum dolor sit amet consectetur adipisicing.</p>
                        </div>
                        <div className="border border-white/10 p-4 text-white rounded-xl shadow-sm">
                            <h2 className="text-lg font-semibold">Last and feasible topics</h2>
                            <p className='text-gray-300'>Lorem, ipsum dolor sit amet consectetur adipisicing.</p>
                        </div>
                        <div className="border border-white/10 p-4 text-white rounded-xl shadow-sm">
                            <h2 className="text-lg font-semibold">Last and feasible topics</h2>
                            <p className='text-gray-300'>Lorem, ipsum dolor sit amet consectetur adipisicing.</p>
                        </div>
                        </div>
                        <div>
                        <button className="bg-[#00D8A5] px-8 text-white py-3 rounded-full hover:scale-105 ease-in-out duration-300">Start Listening</button>
                        </div>
                    </div>

                    <div className="flex justify-center items-center relative">
                        <div className='w-100 h-full'>
                        <img src={concentrated} alt="" className='h-full object-cover rounded-full' />
                        </div>
                        <img src={podCast} alt="" className='w-52 h-52 p-1 bg-white/10 rounded-[25%] absolute bottom-0 left-4' />
                    </div>
                </div>

            </div>


        </div>
    )
}

export default Others
