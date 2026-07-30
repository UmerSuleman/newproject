import Links from "./Links"
import Logo from "./Logo"
import Buttons from './Buttons'
const Header = ({ onSigninClick }) => {
  return (
    <div className="max-w-full height-full mx-auto bg-blue-500 px-4 py-2 flex justify-between">
      <Logo/>
      <Links/>
      <Buttons onSigninClick={onSigninClick} />
    </div>
  )
}

export default Header
