import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import axios from "axios";
import {
  MDBBtn,
  MDBContainer,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBRow,
  MDBCol,
  MDBIcon,
  MDBInput,
} from "mdb-react-ui-kit";
import { userContext } from "../../App";
import Header from "../Header";
import logo from "../Login/Amal’s Fashion.png";

function Login() {
  const { setToken, isLoggedIn, setIsLoggedIn } = useContext(userContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()
  // function to handle login click
  const handleLoginClick = () => {
    axios
      .post(`http://localhost:5000/users/login`, { email, password })
      .then((response) => {
        console.log(response);
        const token = response.data.token;
        setToken(token);
        localStorage.setItem("token", token);
        localStorage.setItem("isLoggedIn", true);
        // setIsLoggedIn(true);
        navigate("/cart")
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <>
      <Header />
      <MDBContainer className="my-4">
        <MDBCard>
          <MDBRow className="g-0">
            <MDBCol md="6">
              <MDBCardImage
                src={logo}
                alt="login form"
                style={{ height: "600x" }}
                className="rounded-start w-100"
              />
            </MDBCol>

            <MDBCol md="6" className="mt-">
              <MDBCardBody className="d-flex flex-column">
                <h5
                  className="fw-normal my-4 pb-3"
                  style={{ letterSpacing: "1px" }}
                >
                  Sign into your account
                </h5>

                <MDBInput
                  wrapperClass="mb-4"
                  label="Email address"
                  id="formControlLg"
                  type="email"
                  size="lg"
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
                <MDBInput
                  wrapperClass="mb-4"
                  label="Password"
                  id="formControlLg"
                  type="password"
                  size="lg"
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                />

                <MDBBtn
                  className="mb-4 px-5"
                  color="dark"
                  size="lg"
                  onClick={handleLoginClick}
                >
                  Login
                </MDBBtn>
                <a className="small text-muted" href="#!">
                  Forgot password?
                </a>
                <p className="mb-5 pb-lg-2" style={{ color: "#393f81" }}>
                  Don't have an account?{" "}
                  <a href="http://localhost:3000/register" style={{ color: "#393f81" }}>
                    Register here
                  </a>
                </p>
              </MDBCardBody>
            </MDBCol>
          </MDBRow>
        </MDBCard>
      </MDBContainer>
    </>
  );
}

export default Login;
