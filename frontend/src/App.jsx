import './App.css';
import Task from './pages/Task';
import Table from './componenents/Table';
import LoginForm from './pages/LoginForm';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import SignIn from './pages/signIn';
import Deconnextion from './pages/Deconnextion';
import SideBar from './componenents/SideBar';
import { IoMailOpen } from 'react-icons/io5';
import Profile from './pages/Profile';
function App() {
return (
  <Router>
    <Routes>
      <Route path='/' element={<LoginForm/>}></Route>
      <Route path='/SignIn' element={<SignIn/>}></Route>
       <Route path='/Tasks' element={<Task />}></Route>
       <Route path='/Deconnection' element={<Deconnextion></Deconnextion>}></Route>
       <Route path='/profil' element={<Profile></Profile>}></Route>
    </Routes>
  </Router>
  
  //  <Task></Task>
  
);
 
}

export default App
