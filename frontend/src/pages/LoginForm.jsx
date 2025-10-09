import React, { useState,useContext } from "react";
import './LoginForm.css';
import '../App.css';

import { Link, Navigate, useNavigate } from 'react-router-dom';
import loginPic from './assets/loginPic.png';
import { MdOutlineTextFields } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import { authContext } from "./context_provider";
import { login } from "../services/auth";  // API call
function LoginForm() {
  // State for inputs
   const { saveAuthToken } = useContext(authContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  
  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(username, password); // call Django API
      console.log("authToken=", response.token);
      saveAuthToken(response.token); 
      setUsername(''); 
      setPassword(''); 
      navigate("/Tasks");
      // You can redirect user here if you want, e.g. navigate("/profile")
    } catch (err) {
      alert("❌ " + err.message);
    }
  };

  return (
    <div className='wrapper'>
      <div
        className="left-side"
        style={{ backgroundImage: `url(${loginPic})` }}
      ></div>

      <div className="right-side">
        <form onSubmit={handleSubmit}>
          <h1>Bonjour!</h1>
          <h3>Entrer vos informations pour connecter</h3>

          <p>Nom utilisateur</p>
          <div className='input-box'>
            <MdOutlineTextFields />
            <input
              type="text"
              placeholder='Nom utilisateur'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <p>Mot de passe</p>
          <div className='input-box'>
            <CiLock />
            <input
              type="password"
              placeholder='Mot de passe'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className='remeber-forget'>
            <label>
              <input type="checkbox" /> Se rappeler de moi
            </label>
            <a href="#">Mot de passe oublié ?</a>
          </div>

          <button type='submit'>Se connecter</button>

          <div className='register-link'>
            <p>Vous n’avez pas un compte, </p>
            <Link to="/SignIn">inscrivez ici</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
