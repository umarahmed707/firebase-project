import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Forget = () => {

    const auth = getAuth();

    const [email,setemail]=useState("");
    const resetemail=(e)=>{
        e.preventDefault()

         console.log("State Email:", email);
  console.log("Type:", typeof email);
        sendPasswordResetEmail(auth, email)
  .then(() => {
    // Password reset email sent!
    // ..
    console.log("Check your email")
  })
  .catch((error) => {
    console.log(error.code);
    const errorMessage = error.message;
    // ..
  });
    }
  return (
    <div>

<form action="" onSubmit={resetemail}>
    <label htmlFor="">Email
        <input
  type="email"
  value={email}
  placeholder="Enter your email"
  onChange={(e) => {
    console.log(e.target.value);
    setemail(e.target.value)
  }}
/>
    </label><br />
    <Link to={"/login"}>Go to Login Pages</Link>
    <button>Reset Email</button>
</form>

    </div>
  )
}

export default Forget