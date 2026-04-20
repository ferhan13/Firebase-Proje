
import { useState } from "react";
import { auth,  resetPassword } from "../firebase";
import {  updatePassword } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/auth";

export default function UpdateProfile() {

  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [avatar, setAvatar] = useState(user?.photoURL || "");
  const [password, setPassword] = useState("");

   
  const handleProfileSubmit = async e => {
    e.preventDefault();

    await resetPassword(auth.currentUser.email )
    setPassword('');

    await auth.currentUser.reload();

    dispatch(login({
      uid: auth.currentUser.uid,
      email: auth.currentUser.email,
      displayName: auth.currentUser.displayName,
      photoURL: auth.currentUser.photoURL,
      emailVerified: auth.currentUser.emailVerified
    }));
  };

  
  const handleResetSubmit = async e => {
    e.preventDefault();
    if (!password) return;   

    try {
      await updatePassword(auth.currentUser, password);
      alert("Şifre başarıyla güncellendi!");
      setPassword("");
    } catch (err) {
      alert("Şifre güncellenemedi: " + err.message);
    }
  };


  return (
    <div className="grid gap-y-10">

      <form onSubmit={handleProfileSubmit} className="grid gap-y-4">
        <h1 className="text-xl font-bold mb-4">Profili Güncelle</h1>

        <div>
          <label className="block text-sm font-medium text-gray-700">Ad Soyad</label>
          <input
            type="text"
            className="shadow-sm block w-full border-gray-300 rounded-md"
            value={displayName}
            onChange={e => setDisplayName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Fotoğraf URL</label>
          <input
            type="text"
            className="shadow-sm block w-full border-gray-300 rounded-md"
            value={avatar}
            onChange={e => setAvatar(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          Güncelle
        </button>
      </form>


      
      <form onSubmit={handleResetSubmit} className="grid gap-y-4">
        <h1 className="text-xl font-bold mb-4">Şifreyi Güncelle</h1>

        <div>
          <label className="block text-sm font-medium text-gray-700">Yeni Şifre</label>
          <input
            type="password"
            className="shadow-sm block w-full border-gray-300 rounded-md"
            placeholder="Değiştirmek istemezsen boş bırak"
            value={password}
            onChange={e => setPassword(e.target.value)}  
          />
        </div>

        <button
        disabled={!password}
          type="submit"
          className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          Şifreyi Güncelle
        </button>
      </form>

    </div>
  );
}

































































































































