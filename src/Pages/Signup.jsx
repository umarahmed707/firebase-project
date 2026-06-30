
import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Signup = () => {

    const [email, setemail] = useState("")
    const [password, setPassword] = useState("")
    const auth = getAuth();
    const register = (e) => {
         e.preventDefault();

        createUserWithEmailAndPassword(auth, email, password)
        try {

        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div>
            <h1>Sign up</h1>
            <form action="" onSubmit={register}>
                <label htmlFor="">Email
                    <input type="text" value={email} onChange={(e) => { setemail(e.target.value) }} placeholder='Enter your name' />
                </label>
                <label htmlFor="">Password
                    <input type="text" value={password} onChange={(e) => { setPassword(e.target.value) }} placeholder='Enter your password' />
                </label>
                <button>Submit</button>
            </form>
            <Link to={"/login"}>Already Have an Account</Link>
        </div>
    )
}

export default Signup