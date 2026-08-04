
const Form = () => {
  return (
    <div className="max-w-full h-full mx-auto bg-[#111A3E] px-4 py-2 flex justify-between">
      <div className="flex flex-col justify-center items-center bg-purple-900 w-full h-full pt-14 rounded-xl">
        <h2 className="text-white text-4xl">New Episodes will <span className="text-green-500">always</span> updated regularly</h2>
        <p className="text-white">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente delectus architecto ullam earum</p>
        <div className="my-12">
          <form>
            <input type="email" placeholder="johndoe@gmail.com" className="border pl-8 border-[#111A3E] rounded-full bg-[#111A3E] placeholder:text-white"/>
            <button className="mx-12 text-white bg-[#00D8A5] px-9 py-2 rounded-full">Subscribe</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Form
