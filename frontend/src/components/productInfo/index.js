import Swal from "sweetalert2";
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../../App";
import { Container, Row, Col, Button, Image } from "react-bootstrap";
import axios from "axios";
import Header from "../Header";
import Footer from "../Footer";

export const ProductInfo = () => {
  const { currentProduct, token } = useContext(userContext);
  const navigate = useNavigate();

  if (!currentProduct) {
    return <div>No product selected</div>;
  }

  const { name, price, description, image, _id } = currentProduct;
  const product = _id;

  return (
    <>
      <Header />
      <Container className="bg-white text-center py-3 mt-5 col-lg-8 mb-5">
        <Row>
          <Col lg={7}>
            <div className="left-images">
              <Image
                src={image}
                alt={name}
                fluid
                width={"70%"}
                height={"50%"}
              />
            </div>
          </Col>
          <Col lg={4} className="mt-5" style={{ fontSize: "1.2rem" }}>
            <div className="right-content mt-3">
              <h4 className="right-content mb-3 fw-bolder">{name}</h4>
              <p>{description}</p>
              <div className="total">
                <h4>Total: $ {price}</h4>
                <div className="main-border-button">
                  <Button
                    variant="dark"
                    className="mt-3 mx-1 "
                    onClick={() => {
                      console.log("Back to Shop clicked");
                      navigate("/"); // Navigate back to the shop or the desired route
                    }}
                  >
                    Back to Shop
                  </Button>
                  <Button
                    variant="primary"
                    className="mt-3 mx-1"
                    onClick={() => {
                      console.log("Add to cart clicked", product);
                      localStorage.getItem("isLoggedIn")
                        ? axios
                            .put(
                              "http://localhost:5000/carts",
                              { product },
                              {
                                headers: {
                                  Authorization: `Bearer ${token}`,
                                },
                              }
                            )
                            .then((result) => {
                              console.log("uuuu", result.data.message);
                              Swal.fire({
                                position: "top-end",
                                icon: "success",
                                title: result.data.message,
                                showConfirmButton: false,
                                timer: 1500,
                              });
                            })
                        : navigate("/login");
                    }}
                  >
                    Add To Cart
                  </Button>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      <Footer />
    </>
  );
};
