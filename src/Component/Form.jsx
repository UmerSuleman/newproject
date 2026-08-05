
const Form = () => {
  return (
    <div className="bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto py-10">
        <div className="flex flex-col gap-8 justify-center items-center bg-[#3E2F60] py-12  w-full h-full rounded-xl">
          <div className='text-center max-w-xl'>
            <h2 className="text-white font-bold text-5xl">New Episodes will <span className="text-green-500">always</span> updated regularly</h2>
            <p className="text-white mt-8">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente delectus architecto ullam earum</p>
            <form className="flex gap-4 mt-8">
              <input type="email" placeholder="johndoe@gmail.com" className="border w-full px-8 py-3 border-[#111A3E] rounded-full bg-[#111A3E] placeholder:textgray-300 text-white" />
              <button className=" text-white bg-[#00D8A5] px-9 py-3 rounded-full">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Form
