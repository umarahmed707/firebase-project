import React, { useState } from "react";
import "./PostCard.css";
import moment from "moment";
import { Button, Modal } from "react-bootstrap";
import { arrayRemove, arrayUnion, doc, updateDoc } from "firebase/firestore";

const PostCard = ({ post, db, refetchFunc, currentUser }) => {

    // console.log("post", post)
const [showComment, setShowComment] = useState(false);
const [comment, setComment] = useState("");
    const [show, setShow] = useState(false);
    const [title, setTitle] = useState(post.title);
    const [photoUrl, setPhotoUrl] = useState("")

    const handleClose = () => {
        setShow(false);
        setTitle(post.title);
        setPhotoUrl("")
    }

    const postInSec = post?.posted_time?.seconds || 0
console.log(post)
    const date = new Date( postInSec * 1000);
    // 12-6-2026 9:
    const formatedDate = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`

    //   Date: DD --> 12, 
    //   Month: MM --> 02, MMM --> Feb, MMMM: Febuary 
    //   Year:  YY --> 26, YYYY --> 2026
    //   hh --> 0, 23 HH --> 1, 12 AM, PM
    //   mm -->
    //   ss -->

    const updatePost = async() => {
        const updateTimestamp = await updateDoc(doc(db, 'posts', post.id), {
            // timestamp: serverTimestamp()
            title,
            imageUrl: photoUrl || post.imageurl,
        });
        handleClose();
        refetchFunc()
    }

 
const handleLike = async () => {
  const postRef = doc(db, "posts", post.id);

  if (post.likes?.includes(currentUser.uid)) {
    await updateDoc(postRef, {
      likes: arrayRemove(currentUser.uid),
    });
  } else {
    await updateDoc(postRef, {
      likes: arrayUnion(currentUser.uid),
    });
  }

  refetchFunc();
};
const handleComment = async () => {
  if (!comment.trim()) return;

  const postRef = doc(db, "posts", post.id);

  await updateDoc(postRef, {
    comments: arrayUnion({
       user_name: currentUser.displayName,
        profile: currentUser.photoURL,
         user_id: currentUser.uid,
      text: comment,
      createdAt: new Date(),
    }),
  });
  console.log(post.comments);

  setComment("");
  setShowComment(false); // Input hide ho jayega
  refetchFunc();
};


const handleShare = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: post.title,
        text: post.title,
        url: window.location.href,
      });
    } catch (err) {
      console.log(err);
    }
  } else {
    await navigator.clipboard.writeText(window.location.href);
    alert("Post link copied!");
  }

  await updateDoc(doc(db, "posts", post.id), {
    shares: (post.shares || 0) + 1,
  });

  refetchFunc();
};
    return (
        <>
            <div className="post-card">
                <div className="d-flex align-items-center justify-content-between">

                    <div className="post-header">
                        {post.profile ?( <img
                            src={post.profile}
                            alt={post.user_name}
                            className="profile-image"
                        />):(
          (post?.user_name[0].toUpperCase())

                        )
                        }
                       

                        <div className="user-info">
                            <h4>{post.user_name}</h4>
                            <span>{moment(formatedDate, "DD-MM-YYYY hh:mm:ss").fromNow()}</span>
                        </div>
                    </div>
                    {
                        post.user_id == currentUser.uid ?
                        <button onClick={() => {setShow(true)}}>Edit</button>
                        :
                        null
                    }

                </div>

                <div className="post-content">
                    <p>{post.title}</p>

                    {post.imageurl && (
                        <img
                            src={post.imageurl}
                            alt="Post"
                            className="post-image"
                        />
                    )}
                </div>

                <div className="post-actions">
  <button onClick={handleLike}>
    👍 Like ({post.likes?.length || 0})
  </button>
<button onClick={() => setShowComment(!showComment)}>
  💬 Comment ({post.comments?.length || 0})
</button>

  <button onClick={handleShare}>
    ↗ Share ({post.shares || 0})
  </button>
</div>

            </div>
{showComment && (
  <div className="comment-section">

    <div className="comments-list">
      {post.comments?.length > 0 ? (
        post.comments.map((item, index) => (
          <div key={index} className="comment-item">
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
        src={item.profile}
        alt={item.user_name}
        className="comment-profile"
         style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  
         }}
      />
            ) : (
          (item?.displayName[0].toUpperCase())
            )}
          </div>

         
            <strong>{item.user_name}</strong>

        </div>
            {/* {item.profile ?(
      <img
        src={item.profile}
        alt={item.user_name}
        className="comment-profile"
         style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius:"50%"
                  
         }}
      />
            ):(
      <div className="comment-avatar">
            {item.user_name?.charAt(0).toUpperCase()}
          </div>

            ) } */}
       
            <p>{item.text}</p>
          </div>
        ))
      ) : (
        <p>No comments yet.</p>
      )}
    </div>

    <div className="comment-box">
      <input
        type="text"
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button onClick={handleComment}>
        Send
      </button>
    </div>

  </div>
)}
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Update Post</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <label htmlFor="">
                        Title: <input type="text" value={title} onChange={(e) => {
                            setTitle(e.target.value)
                        }} />
                    </label>
                    <br />
                    <br />
                    <label htmlFor="">
                        Image Url: <input type="file" value={photoUrl} onChange={(e) => {
                            setPhotoUrl(e.target.value)
                        }} />
                    </label>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={updatePost}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default PostCard;