import Swal from "sweetalert2";

import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../../App";
import { Container, Row, Col, Button, Image } from "react-bootstrap";
import axios from "axios";
import Header from "../Header";

export const ProductInfo = () => {
  const { currentProduct, token, isLoggedIn } = useContext(userContext);
  const navigate = useNavigate();

  if (!currentProduct) {
    return <div>No product selected</div>;
  }

  const { name, price, description, image, _id } = currentProduct;
  const product = _id;
  return (
    <>
      <Header />
      <Container className="bg-white text-center py-5 mt-5 col-lg-8">
        <div>ProductInfo</div>
        <Row>
          <Col lg={8}>
            <div className="left-images">
              <Image src={image} alt={name} fluid />
            </div>
          </Col>
          <Col lg={4}>
            <div className="right-content">
              <h4>{name}</h4>
              <span className="price">$ {price}</span>
              <p>{description}</p>
              {/* Add your other product details here */}
              <div className="total">
                <h4>Total: $ {price}</h4>
                <div className="main-border-button">
                  <Button
                    variant="primary"
                    onClick={() => {
                      console.log("Add to cart clicked", product);
                      isLoggedIn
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
                              // console.log("result", result);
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
    </>
  );
};
