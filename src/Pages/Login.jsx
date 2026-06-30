import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Login = () => {

    const auth = getAuth();
    const[email,setemail]=useState("")
    const[password,setPassword]=useState("")

    const Login =(e)=>{
       e.preventDefault();
signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    // ...
    console.log("Login Successfully")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });
    }

  return (
    <div>
        <h1>Login</h1>
        <form action="" onSubmit={Login}>
            <label htmlFor="">Email
                <input type="text" value={email} onChange={(e)=>{setemail(e.target.value)}} placeholder='Enter your name' />
            </label>
              <label htmlFor="">Password
                <input type="text" value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder='Enter your password' />
            </label>
            <button>Login</button>
        </form>
        <Link to={"/forget"}>Forget the email</Link>
        <Link to={"/signup"}>Create a Account</Link>
    </div>
  )
}

export default Login