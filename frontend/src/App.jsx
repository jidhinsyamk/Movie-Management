import React from 'react';
import { BrowserRouter as Router,Routes,Route,Navigate } from 'react-router-dom'; 
import Navbar from './components/navbar.jsx';
import Register from './pages/register.jsx';
import Login from './pages/login.jsx'
import Home from './pages/homePage.jsx';
import Movie from './pages/MovieSearch.jsx';
import SavedMovies from './pages/SavedMovies.jsx';

function App() {
   
const token=localStorage.getItem("token");


  return (
    <>
    <Router>
       
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/movie' element={<Movie/>}/>
        <Route path='/list' element={<SavedMovies/>}/>
        
        


      </Routes>
    </Router>
    
    </>
  )
}

export default App
