import React, { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import ProductDetails from "./components/ProductDetails";
import CartPage from "./pages/CartPage";

const App = () => {


  const [loggedUser, setLoggedUser] = useState(
    JSON.parse(localStorage.getItem("loggedUser"))
  );

  return (
    <BrowserRouter>
      <Routes>
      
        <Route path="/" element={<LoginPage setLoggedUser={setLoggedUser} />} />

        <Route path="/register" element={<RegisterPage />} />

        
        <Route path="/dashboard" element={<Dashboard loggedUser={loggedUser} />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path='/cart' element={<CartPage/>}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;