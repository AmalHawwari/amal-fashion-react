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
import { Search } from "./components/Search";
import { Filter } from "./components/Filter/indesx";
import { Checkout } from "./components/Checkout";

export const userContext = createContext();

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  // const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("isLoggedIn")
 
  const [products, setProducts] = useState([])
  const [currentProduct, setCurrentProduct] = useState(null)
  const [category, setCategory] = useState("")
  const [name, setName] = useState(localStorage.getItem("name"))
  const [sortBy, setSortBy] = useState("")
  return (
    <div className="App">
      <userContext.Provider
        value={{ token, setToken, products, setProducts, currentProduct, setCurrentProduct, category, setCategory, name, setName, sortBy, setSortBy}}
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
          <Route path="products/search" element={<Search/>}/>
          <Route path="products/sort/:sortBy" element={<Filter/>}/>
          <Route path="/checkout" element={<Checkout/>}/>
        </Routes>
      </userContext.Provider>
    </div>
  );
}

export default App;
