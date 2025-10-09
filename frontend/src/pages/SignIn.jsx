
import './LoginForm.css'
import '../App.css';
import { useState } from "react";
import loginPic from './assets/loginPic.png'
import { register } from "../services/auth";
import { MdOutlineTextFields, MdLocalPhone } from "react-icons/md";
import { CiLock, CiMail } from "react-icons/ci";
import { Link, useNavigate } from 'react-router-dom';
import { classNames } from 'primereact/utils';
import { useContext } from "react";
import { authContext } from "./context_provider";
function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setemail] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState({});
  const [success, setSuccess] = useState("");
  const { saveAuthToken } = useContext(authContext);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError({});
    try {
      const response = await register(username, email, password);
      // If axios succeeds (status 2xx), you get the parsed data directly
      alert("Account created!");
      console.log("authToken=", response.token);
      saveAuthToken(response.token);
      setUsername("");
      setemail("");
      setPassword("");
      navigate("/Tasks");
    } catch (err) {
      console.error("Error:", err);
      if (err.response?.data) {
        setError(err.response.data);
      } else {
        setError({ general: ["Something went wrong, try again."] });
      }
    }
  };

  return (
    <div className='wrapper'>
      <div className="left-side" style={{ backgroundImage: `url(${loginPic})` }}></div>
      <div className="right-side">
        <form onSubmit={handleSubmit}>
          <h1>Inscription</h1>
          <h3>Entrer vos informations pour vous inscrir</h3>
          {success && <p style={{ color: "green" }}>{success}</p>}
          <p>Nom utilisateur</p>
          <div className='input-box'>
            <MdOutlineTextFields />
            <input type="text" placeholder='Nom utilisateur' required
              onChange={(e) => setUsername(e.target.value)} />
          </div>
          {/* {error.username && <p style={{ color: "red" }}>{error.username[0]}</p>} */}
          {error.username && error.username.map((err, i) => (
            <p key={i} className="error">{err}</p>
          ))}

          <p>Email</p>
          <div className='input-box'>
            <CiMail />
            <input type="text" placeholder='myusername@gmail.com' required
              onChange={(e) => setemail(e.target.value)} />
          </div>
          {error.email && error.email.map((err, i) => (
            <p key={i} className="error"> {err}</p>))}

          <p>Numero de telephone</p>
          <div className='input-box'>
            <MdLocalPhone />
            <input type="text" placeholder='Numero de téléphone' required />
          </div>
          <p>Mot de passe</p>
          <div className='input-box'>
            <CiLock />
            <input type="password" placeholder='Mot de passe' required
              onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error.password && error.password.map((err, i) => (
            <p key={i} className="error">{err}</p>
          ))}
          <button type='submit'>S’inscrire</button>
          <div className='register-link'>
            <p>Vous avez deja un compte ? </p><Link to="/">Connecter-vous</Link>

          </div>

        </form>
      </div>
    </div>
  );
}
export default SignIn