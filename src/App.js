//import logo from './logo.svg';
import './App.css';

//import ProductList from './Employee';

//import Weather from './SideEffects';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Navbar from './Components/Navbar';
import Home from './Components/Home';
 import Login from './Components/Login';
import Cart from './Components/Cart';
function App() {
  return (
    
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/cart" element={<Cart/>}></Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
