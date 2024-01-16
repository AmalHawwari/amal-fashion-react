import "./App.css";
import "mdb-react-ui-kit/dist/css/mdb.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { Routes, Route } from "react-router-dom";
import { createContext, useState } from "react";
// components
import Register from "./components/Register";
import Login from "./components/Login";
import Header from "./components/Header";
import Home from "./components/Home";
import { ProductInfo } from "./components/productInfo";
import Cart from "./components/cart";
import { Category } from "./components/Category";

export const userContext = createContext();

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn")
  );
  const [products, setProducts] = useState([])
  const [currentProduct, setCurrentProduct] = useState(null)
  const [category, setCategory] = useState("books")
  return (
    <div className="App">
      <userContext.Provider
        value={{ token, setToken, isLoggedIn, setIsLoggedIn, products, setProducts, currentProduct, setCurrentProduct, category, setCategory}}
      >
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={ <Login />}/>
          {/* <Route path="/" element={<Header/>}/> */}
          <Route path="/" element={<Home/>}/>
          <Route path="/productInfo" element={<ProductInfo/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="*" element={<h1>404 Not Found</h1>}/>
          <Route path= "/:category" element={<Category/>}></Route>
        </Routes>
      </userContext.Provider>
    </div>
  );
}

export default App;
