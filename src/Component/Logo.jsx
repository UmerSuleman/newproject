import { Link } from "react-router-dom"


function Logo() {


  return (
     <Link to="/" className="flex gap-3 items-center">
        <div className="flex">
            <div className='w-3 h-6 bg-[#00D8A5] rounded-tl-full rounded-bl-full'/>
            <div className='w-3 h-6 bg-[#F88FC2] mt-3 rounded-br-full rounded-tr-full'/>
        </div>
        <div className="font-semibold text-white text-2xl">Podux</div>
     </Link>
  )
}

export default Logo
