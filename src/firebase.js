

import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  updatePassword,
  sendEmailVerification,
  onAuthStateChanged
} from "firebase/auth";
import toast from "react-hot-toast";
import store from "./store";
import { login, logout as logoutRedux } from "./store/auth"; // REDUX ACTIONLAR

const firebaseConfig = {
  apiKey: "AIzaSyDVBOz2yaNnEdAR8WR7AopqOg5ArRa4Tq4",
  authDomain: "prototurk-auth-605db.firebaseapp.com",
  projectId: "prototurk-auth",
  storageBucket: "prototurk-auth-605db.appspot.com",
  messagingSenderId: "801167025878",
  appId: "1:801167025878:web:c77bd6c56357eb45d48b77"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);



export const logoutUser = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    toast.error(error.message);
  }
};



export const register = async (email, password) => {
  try {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    return user;
  } catch (error) {
    toast.error(error.message);
    return null;
  }
};



export const loginUser = async (email, password) => {
  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return user;
  } catch (error) {
    toast.error(error.message);
  }
};



export const emailVerification = async () => {
  try {
    if (!auth.currentUser) throw new Error("Kullanıcı oturum açmamış");
    await sendEmailVerification(auth.currentUser);
    toast.success(`Doğrulama maili ${auth.currentUser.email} adresine gönderildi`);
  } catch (error) {
    toast.error(error.message);
  }
};



export const update = async (data) => {
  try {
    await updateProfile(auth.currentUser, data);
    toast.success("Profil güncellendi.");
    return true;
  } catch (error) {
    toast.error(error.message);
  }
};

export const resetPassword = async password => {
  try {
    await updatePassword(auth.currentUser, password);
    toast.success("Parolanız güncellendi.");
    return true;
  } catch (error) {
    toast.error(error.message);
  }
};



onAuthStateChanged(auth, (user) => {
  if (user) {
    store.dispatch(login({   // 🔹 
      uid: user.uid,
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified
    }));
  } else {
    store.dispatch(logoutRedux()); 
  }
});


export default app;











































































































































































