import React, { useContext } from "react";
import { userContext } from "../../App";
import { Container, Row, Col, Button, Image } from "react-bootstrap";
import axios from "axios";
import Header from "../Header";

export const ProductInfo = () => {
  const { currentProduct, token } = useContext(userContext);

  if (!currentProduct) {
    return <div>No product selected</div>;
  }

  const { name, price, description, image, _id } = currentProduct;
  const product = _id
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
                      axios.put(
                        "http://localhost:5000/carts",
                        { product },
                        {
                          headers: {
                            Authorization: `Bearer ${token}`,
                          },
                        }
                      );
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
