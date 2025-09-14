import React, { useContext } from 'react'
import {BrowserRouter,Routes,Route, Navigate} from "react-router-dom";
import Navbar from './components/Navbar';
import Register from './components/Register';
import Profile from './components/Profile';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import "./App.css";
import ProtectedRoute from './utils/ProtectedRoute';
import { AuthContext } from './context/authContext';
const App = () => {
  const{user,loading}=useContext(AuthContext);
  if(loading){
    return <div>Loading...</div>
  }
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={user?<Navigate to="/dashboard"/>:<Navigate to="/login"/>}></Route>
      <Route path="/login" element={user?<Navigate to="/dashboard"/>:<Login/>}></Route>
      
      <Route path="/register" element={<Register/>}></Route>
      <Route path="/dashboard" element={<ProtectedRoute>
        <Dashboard/>
      </ProtectedRoute>}></Route>
      <Route path="/profile" element={
        <ProtectedRoute><Profile/></ProtectedRoute>
      }></Route>

      

    </Routes>

    </BrowserRouter>
  )
}

export default App
