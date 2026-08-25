import {useGoogleLogin} from '@react-oauth/google'
import { googleAuth } from '../api/api'
const Googlelogin = () => {

  const responseGoogle = async(authResult) =>{
    try {
      if(authResult['code']){
          const result = await googleAuth(authResult['code'])
          const {email, name,image} = result.data.user
          console.log("data : " ,  result.data.user)
      }
    } catch (error) {
      console.log("Unable to fetch Code", error)
      
    }
  }


  const google_login = useGoogleLogin({
    onSuccess:responseGoogle,
    onError:responseGoogle,
    flow:'auth-code'
  })
  return (
    <div className="app">
        <h1>Google Login</h1>
        <button
        onClick={() => {console.log("Button clicked...");google_login()}}
        >Log in with Google</button>
      
    </div>
  )
}

export default Googlelogin
