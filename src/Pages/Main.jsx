import Text from '../Component/Text'
import PodCast from '../Component/PodCast'
import Videos from '../Component/Videos'
import Share from '../Component/Share'  
import Others from '../Component/Others'
import Form from '../Component/Form'

const Routers = () => {
  return (

          <>
          <div className="bg-[#111827]">
            <Text />
            <PodCast/>
            <Videos/>
            <Share />
            <Others />
            <Form />
          </div>
          </>
  )
}

export default Routers
