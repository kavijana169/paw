import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, provider } from './firebase_config'

function SigninGoogle() { 

    function handleSigninGoogle(){
        signInWithPopup(auth,provider)
        .then (res => {
            console.log(res);
            
        })
    }




  return (
    <div>
       
         SigninGoogle 
        <button onClick={handleSigninGoogle}> SigninGoogle

        </button>
    </div>
  )
}

export default SigninGoogle
