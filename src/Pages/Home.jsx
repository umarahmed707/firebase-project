import { getAuth } from "firebase/auth";
import { addDoc, collection, doc, getDocs, getFirestore, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../Component/PostCard'
import userEvent from '@testing-library/user-event'
import axios from 'axios'


const Home = () => {
  const [title, setTitle] = useState("")
  const [file, setFile] = useState("")
  const [fetach, setFetach] = useState(false)
  const [posts, setPosts] = useState([])

  const auth = getAuth();
  const currentUser = auth.currentUser;

  const db = getFirestore();

  const addpost = async (e) => {
    e.preventDefault()
    try {

      let imageRes;

      if (file) {
        const formData = new FormData();
        // {}
        formData.append("file", file);
        //{file: file}
        formData.append("upload_preset", "posts-image");
        imageRes = await axios.post("https://api.cloudinary.com/v1_1/dw2jrfzql/upload", formData);
      }

      const docref = await addDoc(collection(db, "posts"), {
        user_name: currentUser.displayName,
        profile: currentUser.photoURL,
        email: currentUser.email,
        user_id: currentUser.uid,
        title,
        posted_time: serverTimestamp(),
        imageurl: imageRes?.data.url || null
      });
      setFetach(!fetach)
    } catch (error) {
      console.log(error)
    }
  }
  const getpost = async () => {
    try {
      const q = query(collection(db, "posts"), orderBy("posted_time", "asc"));

      const querySnapshot = await getDocs(q);
      let productArr = []
      querySnapshot.forEach((doc) => {
        let newobj = {
          ...doc.data(),
          id: doc.id
        }
        console.log(currentUser);
        console.log(currentUser.displayName);
        console.log(currentUser.photoURL);

        productArr.push(newobj)
      });
      setPosts(productArr.reverse())
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    let unsubcribe;
    const getrealtimeupdates = () => {
      console.log("getrealtimeupdates")

      const q = query(collection(db, "posts"));
      unsubcribe = onSnapshot(q, (querySnapshot) => {
        let productArr = []
        querySnapshot.forEach((doc) => {
          let newobj = {
            ...doc.data(),
            id: doc.id
          }
          productArr.push(newobj)
        });

        setPosts(productArr.reverse())
      })
      console.log("end of function")
    }
    getrealtimeupdates()

    return () => {
      unsubcribe()

    }

  }, [])


  return (
    //     getFirestore()
    // collection()
    // addDoc()
    // getDocs()
    // query()
    // where()
    // orderBy()
    // updateDoc()
    // deleteDoc()
    // onSnapshot()

    <div>
      <h1>Home</h1>

      <form action="" onSubmit={addpost}>
        <label htmlFor="">Post Title
          <input type="text" placeholder='Enter the title' onChange={(e) => setTitle(e.target.value)} />
        </label> <br />
        <label htmlFor="">Post Image
          <input type="file" name="" id="" onChange={(e) => setFile(e.target.files?.[0])} />
        </label>

        <button>Submit</button>
      </form><br />



      <Link to="/">Go to Dashboard</Link>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        {posts.map((eachpost) => {
          return (
            <PostCard
              refetchFunc={() => { setFetach(!fetach) }}
              currentUser={currentUser}
              db={db}
              key={eachpost.id}
              post={eachpost}


            />
          )
        })}
      </div>
    </div>
  )
}

export default Home 