
import { getAuth, sendEmailVerification, signOut, updateProfile } from 'firebase/auth';
import { collection, getDocs, getFirestore, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { Alert, Button, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom'
import PostCard from '../Component/PostCard';

export const Dashboard = () => {
  const auth = getAuth();
  const currentUser = auth.currentUser;


  const [username, setusername] = useState("")
  const [PhotoURL, setPhotoURL] = useState("")
  const [show, setshow] = useState(false)
  const [showalert, setshowalert] = useState()
  const [posts ,setPosts]=useState([])
  const [reFetch, setReFetch] = useState(false);



  const logout = () => {
    signOut(auth).then(() => {
      // Sign-out successful.
    }).catch((error) => {
      // An error happened.
    });
  }
  const db = getFirestore();


    const getPost = async () => {
    try {
      const q = query(collection(db, "posts"), where("user_id", "==", currentUser.uid));

      const querySnapshot = await getDocs(q);
      let productArr = []
      querySnapshot.forEach((doc) => {
        let newObj = {
          ...doc.data(),
          id: doc.id
        }
        productArr.push(newObj)
      });
      setPosts(productArr.reverse())

    } catch (error) {
      console.log("Err", error)
    }
  }

  useEffect(() => {
    getPost();
  }, [reFetch])



  const Emailverification = () => {
    sendEmailVerification(auth.currentUser)
      .then(() => {
        // Email verification sent!
        // ...
      });
  }

  const handleClose = () => {
    setshow(false)
  }
  const updateuser = () => {
    updateProfile(auth.currentUser, {
      displayName: username, photoURL: PhotoURL
    }).then(() => {
      setshowalert(true)
      handleClose()
      console.log(PhotoURL)

      setTimeout(() => {
        setshowalert(false)
      }, 5000)
    }).catch((error) => {
      // An error occurred
      // ...
    });

  }
  return (
    <div style={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: 'center' }}>
      <h1>Dashboard</h1>
      <Link to="/home">Go to Home Pages</Link>
      <p>{currentUser.email}</p>
      <button onClick={logout}>Log out</button>
      <button onClick={() => { setshow(true) }}>Updates Profile</button>

      {currentUser.emailVerified == false ?
        <Alert key={'variant'} variant={'variant'}>
          Your Email is Not Verified <span style={{cursor:"pointer", textDecoration:"underline"}} onClick={Emailverification}>Click here</span> to Verified
        </Alert>
        :
        null
      }

      {(currentUser?.photoURL || currentUser?.displayName) ? (
        <div className="d-flex align-items-center gap-2">
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              overflow: "hidden",
              backgroundColor: "#0d6efd",
              color: "#fff",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            {currentUser?.photoURL ? (
              <img
                src={currentUser.photoURL}
                alt="Profile"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            ) : (
          (currentUser?.displayName[0].toUpperCase())
            )}
          </div>

          <p style={{ marginTop: "10px" }}>
            {currentUser?.displayName}
          </p>
        </div>
      ) : null}




<div style={{display:"flex",justifyContent:"center", flexDirection:"column", alignItems:"center"}}>
{posts.map((eachpost)=>{
return(
    <PostCard
  refetchFunc={()=>{setReFetch(!reFetch)}}
  currentUser={currentUser}
  db={db}
  key={eachpost.id}
  post={eachpost}
  />
)
})}
</div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Update User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <label htmlFor="">
            Name: <input type="text" value={username} onChange={(e) => {
              setusername(e.target.value)
            }} />
          </label>
          <br />
          <br />
          <label htmlFor="">
            Photo Url: <input type="text" value={PhotoURL} onChange={(e) => {
              setPhotoURL(e.target.value)
            }} />
          </label>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={updateuser}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>


      {showalert ?
        <div style={{ position: "fixed", left: "0", margin: "0" }}>
          <Alert key={'success'} variant={'success'}>
            Updates Profile
          </Alert>
        </div>
        :
        null
      }

    </div>
  )
}
