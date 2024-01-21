import React, { useContext } from "react";
import Header from "../Header";
import Footer from "../Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { userContext } from "../../App";
import Swal from "sweetalert2";

export const Checkout = () => {
  const navigate = useNavigate();
  const { token } = useContext(userContext);
  const removeCart = () => {
    axios
      .delete("http://localhost:5000/carts", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
  };

  return (
    <>
      <Header />
      <div className="container mt-4 mb-3">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg rounded-lg">
              <div className="card-body">
                {/* <div className="row">
                      <div className="col">
                        <h2 className="text-3xl font-weight-bold">Athletic</h2>
                        <h2 className="text-3xl text-success font-weight-bold">Greens</h2>
                      </div>
                    </div>
                    <div className="row pt-2 text-xs pt-4 pb-4">
                      <span className="font-weight-bold">Information</span>
                      <span className="text-muted ml-1">{'>'}</span>
                      <span className="text-muted ml-1">Shopping</span>
                      <span className="text-muted ml-1">{'>'}</span>
                      <span className="text-muted ml-1">Payment</span>
                    </div>
                    <span>Customer Information</span>
                    <div className="form-group pb-4">
                      <input type="text" name="mail" className="form-control" placeholder="E-mail" />
                      <small className="form-text text-muted">Log out</small>
                    </div> */}
                <span>Shipping Address</span>
                <div className="row my-3">
                  <div className="form-group col-md-6">
                    <input
                      type="text"
                      name="mail"
                      className="form-control"
                      placeholder="First name*"
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <input
                      type="text"
                      name="mail"
                      className="form-control"
                      placeholder="Last name*"
                    />
                  </div>
                </div>
                <div className="form-group my-3">
                  <input
                    type="text"
                    name="mail"
                    className="form-control"
                    placeholder="Company (optional)"
                  />
                </div>
                <div className="form-group my-3">
                  <input
                    type="text"
                    name="mail"
                    className="form-control"
                    placeholder="Address*"
                  />
                </div>
                <div className="form-group my-3">
                  <input
                    type="text"
                    name="mail"
                    className="form-control"
                    placeholder="Apartment, suite, etc. (optional)"
                  />
                </div>
                <div className="row my-3">
                  <div className="form-group col-md-4">
                    <input
                      type="text"
                      name="mail"
                      className="form-control"
                      placeholder="Zipcode*"
                    />
                  </div>
                  <div className="form-group col-md-4">
                    <input
                      type="text"
                      name="mail"
                      className="form-control"
                      placeholder="City*"
                    />
                  </div>
                  <div className="form-group col-md-4">
                    <input
                      type="text"
                      name="mail"
                      className="form-control"
                      placeholder="State*"
                    />
                  </div>
                </div>
                <div className="form-group my-3">
                  <input
                    type="text"
                    name="mail"
                    className="form-control"
                    placeholder="Country*"
                  />
                </div>
                <div className="form-group my-3">
                  <input
                    type="text"
                    name="mail"
                    className="form-control"
                    placeholder="Phone Number*"
                  />
                </div>
                <div className="form-check text-start">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="exampleRadios"
                    id="exampleRadios1"
                    value="option1"
                    checked
                  />
                  <label className="form-check-label" for="exampleRadios1">
                    Pay with Cash
                  </label>
                </div>
                <div className="d-flex justify-content-between align-items-center pt-2 my-3">
                  <button
                    type="button"
                    className="btn btn-outline-dark btn-sm dark"
                    onClick={() => navigate("/cart")}
                  >
                    Return to cart
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      Swal.fire({
                        title: "Are you sure?",
                        showCancelButton: true,
                        cancelButtonText: "Continue Shopping",
                        confirmButtonColor: "#3085d6",
                        cancelButtonColor: "#4F4F4F",
                        confirmButtonText: "Yes, Place Order!",
                      }).then((result) => {
                        if (result.isConfirmed) {
                          Swal.fire({
                            text: "Your Order Has been Placed Successfully.",
                            icon: "success",
                          });
                          removeCart();
                          navigate("/cart");
                        } else if (
                          result.dismiss === Swal.DismissReason.cancel
                        ) {
                          navigate("/");
                        }
                      });
                    }}
                  >
                    Place Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
