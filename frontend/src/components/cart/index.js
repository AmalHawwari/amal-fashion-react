import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { userContext } from "../../App";
import { useNavigate } from "react-router-dom";
import {
  MDBBtn,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBCol,
  MDBContainer,
  MDBIcon,
  MDBInput,
  MDBRow,
  MDBTypography,
} from "mdb-react-ui-kit";
import Header from "../Header";
//import App.css
import "./style.css";
import Footer from "../Footer";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [discountCode, setDiscountCode] = useState(0);
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [invalidCode, setInvalidCode] = useState(false);
  const { token } = useContext(userContext);
  const navigate = useNavigate();

  const getCart = () => {
    axios
      .get("http://localhost:5000/carts", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log("res from cart", res);
        setCart(res.data.cart.products);
      })
      .catch((err) => {
        console.error("Error getting carts ", err);
      });
  };
  const removeFromCart = (indexToRemove) => {
    axios
      .delete(`http://localhost:5000/carts/${indexToRemove}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log(res);
        getCart();
      })
      .catch((err) => console.log(err));
  };
  const handleQuantityChange = (productId, newQuantity) => {
    console.log("newQuantity:", newQuantity);
    axios
      .put(
        `http://localhost:5000/carts/${productId}`,
        { newQuantity },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        getCart();
      })
      .catch((e) => console.log(e));
  };
  // Calculate the total price of all items in the cart after discount is applied
  const calculateTotalPrice = () => {
    const subtotal = cart.reduce((acc, product) => {
      return acc + product.quantity * product.product.price;
    }, 0);

    // Calculate total with discount
    const discount = appliedDiscount / 100;
    const total = subtotal - subtotal * discount;

    return total.toFixed(2);
  };
  const applyDiscount = () => {
    // Apply the discount code when the "Apply" button is clicked
    if (discountCode === "MERAKI9") {
      setAppliedDiscount(9);
      setInvalidCode(false);
    } else {
      setAppliedDiscount(0);
      setInvalidCode(true);
    }
  };
  useEffect(() => {
    getCart();
  }, []);
  return (
    <>
      <Header />
      {localStorage.getItem("isLoggedIn") || false ? (
        <section className="h-100" style={{ backgroundColor: "#FDEFEB" }}>
          <MDBContainer className="py-5 h-100">
            <MDBRow className="justify-content-center align-items-center h-100">
              <MDBCol md="10">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <MDBTypography tag="h3" className="fw-normal mb-0 text-black">
                    Shopping Cart
                  </MDBTypography>
                </div>
                {cart.map((product) => (
                  <>
                    <MDBCard className="rounded-3 mb-4">
                      {console.log(product)}
                      <MDBCardBody className="p-4">
                        <MDBRow className="justify-content-between align-items-center">
                          <MDBCol md="2" lg="2" xl="2">
                            <MDBCardImage
                              className="rounded-3"
                              fluid
                              src={product.product.image}
                              alt={product.product.name}
                            />
                          </MDBCol>
                          <MDBCol md="3" lg="3" xl="3">
                            <p className="lead fw-normal mb-2">
                              {product.product.name}
                            </p>
                          </MDBCol>
                          <MDBCol
                            md="3"
                            lg="3"
                            xl="2"
                            className="d-flex align-items-center justify-content-around"
                          >
                            <MDBBtn
                              color="link"
                              className="px-2"
                              onClick={() => {
                                const input = document.getElementById(
                                  product.product._id
                                );
                                console.log("input", input);
                                input.stepDown();
                                handleQuantityChange(input.id, input.value);
                              }}
                            >
                              <MDBIcon fas icon="minus" />
                            </MDBBtn>

                            <MDBInput
                              min={1}
                              defaultValue={product.quantity}
                              type="number"
                              size="sm"
                              id={product.product._id}
                              onChange={(e) => {
                                const newQuantity = parseInt(
                                  e.target.value,
                                  10
                                );
                                handleQuantityChange(
                                  product.product._id,
                                  newQuantity
                                );
                              }}
                            />

                            <MDBBtn
                              color="link"
                              className="px-2"
                              onClick={() => {
                                const input = document.getElementById(
                                  product.product._id
                                );
                                input.stepUp();
                                handleQuantityChange(input.id, input.value);
                              }}
                            >
                              <MDBIcon fas icon="plus" />
                            </MDBBtn>
                          </MDBCol>
                          <MDBCol md="3" lg="2" xl="2" className="offset-lg-1">
                            <MDBTypography tag="h5" className="mb-0">
                              ${" "}
                              {(
                                product.product.price * product.quantity
                              ).toFixed(2)}
                            </MDBTypography>
                          </MDBCol>
                          <MDBCol md="1" lg="1" xl="1" className="text-end">
                            <a href="#!" className="text-danger">
                              <MDBIcon
                                fas
                                icon="trash text-danger"
                                size="lg"
                                onClick={() => {
                                  removeFromCart(product.product._id);
                                }}
                              />
                            </a>
                          </MDBCol>
                        </MDBRow>
                      </MDBCardBody>
                    </MDBCard>
                  </>
                ))}

                <MDBCard className="mb-4">
                  <MDBCardBody className="p-4 d-flex flex-row">
                    <MDBInput
                      label="Discound code"
                      wrapperClass="flex-fill"
                      size="lg"
                      onChange={(e) => setDiscountCode(e.target.value)}
                    />
                    <MDBBtn
                      className="ms-3 col-2"
                      color="warning"
                      outline
                      size="lg"
                      onClick={applyDiscount}
                    >
                      Apply
                    </MDBBtn>
                  </MDBCardBody>
                </MDBCard>
                {invalidCode && ( // Display invalid code message if invalidCode state is true
                  <p style={{ color: "red" }}>Invalid or expired code</p>
                )}
                <div
                  className="d-flex justify-content-between p-2 mb-2"
                  style={{ backgroundColor: "#e1f5fe" }}
                >
                  <MDBTypography tag="h5" className="fw-bold mb-0">
                    Total:
                  </MDBTypography>
                  <MDBTypography tag="h5" className="fw-bold mb-0">
                    $ {calculateTotalPrice()}
                  </MDBTypography>
                </div>

                <MDBCard>
                  <MDBCardBody>
                    <MDBBtn
                      color="dark"
                      size="lg"
                      className="me-2"
                      onClick={() => {
                        navigate("/");
                      }}
                    >
                      Continue shopping
                    </MDBBtn>
                    <MDBBtn size="lg" onClick={()=>{
                      navigate("/checkout")
                    }}>GO TO CHECKOUT</MDBBtn>
                  </MDBCardBody>
                </MDBCard>
              </MDBCol>
            </MDBRow>
          </MDBContainer>
        </section>
      ) : (
        navigate("/login")
      )}
      <Footer/>
    </>
  );
}
