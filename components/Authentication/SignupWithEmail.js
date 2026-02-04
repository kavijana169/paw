import { signInWithPopup } from 'firebase/auth';
import React from 'react'
import { auth, provider } from './firebase_config';

function SignupWithEmail() {

   function handleSignupwithEmail(){
       signInWithPopup(auth,provider)
        .then (res => {
            console.log(res);
            
        })

   }



  return (
    <div>
          
          <form>

         
    SignupWithEmail

 <button  onClick={handleSignupwithEmail} type='email' placeholder='enter your email'>

 </button>

  </form>



 
    </div>
  )
}

export default SignupWithEmail
