import Links from "./Links"
import Logo from "./Logo"
import Buttons from './Buttons'
const Header = () => {
  return (
    <div className="h-full mx-auto bg-[#111827] px-4 py-6 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
      <Logo/>
      <Links/>
      <Buttons/>
      </div>
    </div>
  )
}

export default Header
