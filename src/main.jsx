import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from './components/Register.jsx';
import Executives from './components/Executives.jsx'
import About from './components/About.jsx';
import Contact from "./components/Contact.jsx";
import Gallery from "./components/Gallery.jsx";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register/>} />
      <Route path='/executives' element={<Executives/>}/>
      <Route path='/aboutus' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/gallery' element={<Gallery/>}/>
    </Routes>
  </BrowserRouter>,
);
