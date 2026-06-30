import logo from './logo.svg';
import './App.css';
import { initializeApp } from "firebase/app";
import Signup from './Pages/Signup';
import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './Pages/Login';
import Home from './Pages/Home';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import {useEffect, useState } from 'react';
import { Dashboard } from './Pages/Dashboard';
import Forget from './Pages/Forget';


function App() {
  // Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA312CLiUQ2WGZue5S5zMf54WX-YXy7DM0",
  authDomain: "my-firebase-c4c95.firebaseapp.com",
  projectId: "my-firebase-c4c95",
  storageBucket: "my-firebase-c4c95.firebasestorage.app",
  messagingSenderId: "98258310657",
  appId: "1:98258310657:web:0e254752eb062be7b29200"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth();


const [login,setLogin]=useState(null)
useEffect(()=>{
onAuthStateChanged(auth, (user) => {
  if (user) {
    setLogin(true)
    const uid = user.uid;
    console.log("User Login" , user)
  } else {
setLogin(false)
console.log("user logout" ,user)
  }
});
},[])

  return (
  <div>
{login == null ?(

<h1>LOADING.........</h1>
) : login ?(
     <Routes>
      
      <Route path="/" element={<Dashboard/>} />
      <Route path="/home" element={<Home/>} />
      <Route path="*" element={<Navigate to={"/home"}/>} />

     
    </Routes>
):(
  <Routes>
      <Route path="/signup" element={<Signup/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/forget" element={<Forget />} />

      <Route path="*" element={<Navigate to={"/login"}/>} />

    </Routes>
)
}

    
  </div>
  );
}

export default App;
