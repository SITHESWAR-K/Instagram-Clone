
import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { useState } from "react";
function Firebase() {
  const [name,setname] = useState()
  const [email,setemail] = useState()
  const [pic,setpic] = useState("")
  const firebaseConfig = {
    apiKey: "AIzaSyAYTEgO8WL9i24rr3M0HeEVFS3vO5pK1aM",
    authDomain: "instagram-clone-in.firebaseapp.com",
    projectId: "instagram-clone-in",
    storageBucket: "instagram-clone-in.firebasestorage.app",
    messagingSenderId: "451048295237",
    appId: "1:451048295237:web:983b73b7c12e118d04cc2c",
    measurementId: "G-DYKFK85ZRE"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth();
  const provider = new GoogleAuthProvider();
  function popp() {
    signInWithPopup(auth, provider)
    .then((result) => {
      const credential = GoogleAuthProvider.credentialFromResult(result);
      // const token = credential.accessToken;
      const user = result.user;
      console.log(user.displayName)
      console.log(user.email)
      console.log(user.photoURL)
      setname(user.displayName)
      setemail(user.email);
      setpic(user.photoURL);
      // window.location.href = ""
    }).catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      const email = error.customData.email;
      const credential = GoogleAuthProvider.credentialFromError(error);
      
    });

  }
  return (
    <div>
      <button onClick={()=>popp()}>click</button>
      <h1>{name}</h1>
      <h2>{email}</h2>
      <img src={pic} width={50} height={50} alt="" />
    </div>
  )
}

export default Firebase