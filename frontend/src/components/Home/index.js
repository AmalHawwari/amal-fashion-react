import React, { useEffect, useState, useContext } from "react";
import { userContext } from "../../App";
import axios from "axios";
import { MDBCarousel, MDBCarouselItem } from "mdb-react-ui-kit";
import Header from "../Header";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { ProductInfo } from "../productInfo";
import { useNavigate } from "react-router-dom";
import Footer from "../Footer";

export default function Home() {
  const { products, setProducts, currentProduct, setCurrentProduct } =
    useContext(userContext);
  const navigate = useNavigate();

  // this function to get all products in home page
  const getAllProducts = () => {
    axios
      .get(`http://localhost:5000/products`)
      .then((res) => {
        setProducts(res.data.products);
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <>
      <Header />
      <MDBCarousel
        showControls
        showIndicators
        fade
        touch={false}
        className="px-5 mk-5"
      >
        <MDBCarouselItem itemId={1}>
          <img
            src="https://res.cloudinary.com/dhgpwshhe/image/upload/v1705442198/Winter_Fashion_Banner_v6pb9a.png"
            height={"500px"}
            className="d-block w-100"
            alt="..."
          />
        </MDBCarouselItem>
        {/* <MDBCarouselItem itemId={2}>
          <img
            src="https://www.buzztribe.news/public/photos/shares/2020/10/10-Winter-Wardrobe-Essentials-Building-a-Capsule-Closet-for-Winter-.jpg"
            height={"500px"}
            className="d-block w-100"
            alt="..."
          />
        </MDBCarouselItem> */}
        <MDBCarouselItem itemId={2}>
          <img
            src="https://imgeng.jagran.com/images/2024/jan/cover%20img%20(1200675%20(16)1704863998473.jpg"
            height={"500px"}
            className="d-block w-100"
            alt="..."
          />
        </MDBCarouselItem>
      </MDBCarousel>

      <section>
        <div className="container my-5">
          <header className="mb-4">
            <h3 className="">New products</h3>
          </header>

          <div className="row">
            {products.slice(-6).map((product) => (
              <div key={product._id} className="col-lg-2 col-md-6 col-sm-6 d-flex">
                <Card className="w-100 my-2 shadow-2-strong">
                  <Card.Img
                    src={product.image}
                    className="card-img-top"
                    style={{ aspectRatio: "1 / 1" }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">${product.price}</p>
                    <div className="card-footer d-flex align-items-end pt-3 px-0 pb-0 mt-auto">
                      <Button style={{"padding": "9px"}} className="btn btn-primary shadow-0 me-1" onClick={() => {
                        setCurrentProduct(product);
                        navigate("/productInfo");
                      }}>
                        Add to cart
                      </Button>
                      <Button
                        href="#!"
                        className="btn btn-light border px-2 pt-2 icon-hover"
                      >
                        <i className="fas fa-heart fa-lg text-secondary px-1"></i>
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mt-5" style={{ backgroundColor: "#f5f5f5" }}>
      <div className="container text-dark pt-3">
        <header className="pt-4 pb-3">
          <h3>Why choose us</h3>
        </header>

        <div className="row mb-4">
          <div className="col-lg-4 col-md-6">
            <figure className="d-flex align-items-center mb-4">
              <span className="rounded-circle bg-white p-3 d-flex me-2 mb-2">
                <i className="fas fa-camera-retro fa-2x fa-fw text-primary floating"></i>
              </span>
              <figcaption className="info">
                <h6 className="title">Reasonable prices</h6>
                <p>Discover our products at affordable prices.</p>
              </figcaption>
            </figure>
          </div>

          <div className="col-lg-4 col-md-6">
            <figure className="d-flex align-items-center mb-4">
              <span className="rounded-circle bg-white p-3 d-flex me-2 mb-2">
                <i className="fas fa-star fa-2x fa-fw text-primary floating"></i>
              </span>
              <figcaption className="info">
                <h6 className="title">Best quality</h6>
                <p>Experience top-notch quality with our products.</p>
              </figcaption>
            </figure>
          </div>

          <div className="col-lg-4 col-md-6">
            <figure className="d-flex align-items-center mb-4">
              <span className="rounded-circle bg-white p-3 d-flex me-2 mb-2">
                <i className="fas fa-plane fa-2x fa-fw text-primary floating"></i>
              </span>
              <figcaption className="info">
                <h6 className="title">Worldwide shipping</h6>
                <p>Get our products delivered globally with our efficient shipping services.</p>
              </figcaption>
            </figure>
          </div>

          <div className="col-lg-4 col-md-6">
            <figure className="d-flex align-items-center mb-4">
              <span className="rounded-circle bg-white p-3 d-flex me-2 mb-2">
                <i className="fas fa-users fa-2x fa-fw text-primary floating"></i>
              </span>
              <figcaption className="info">
                <h6 className="title">Customer satisfaction</h6>
                <p>Our priority is ensuring the satisfaction of our customers.</p>
              </figcaption>
            </figure>
          </div>

          <div className="col-lg-4 col-md-6">
            <figure className="d-flex align-items-center mb-4">
              <span className="rounded-circle bg-white p-3 d-flex me-2 mb-2">
                <i className="fas fa-thumbs-up fa-2x fa-fw text-primary floating"></i>
              </span>
              <figcaption className="info">
                <h6 className="title">Happy customers</h6>
                <p>Join the community of happy customers who trust our products.</p>
              </figcaption>
            </figure>
          </div>

          <div className="col-lg-4 col-md-6">
            <figure className="d-flex align-items-center mb-4">
              <span className="rounded-circle bg-white p-3 d-flex me-2 mb-2">
                <i className="fas fa-box fa-2x fa-fw text-primary floating"></i>
              </span>
              <figcaption className="info">
                <h6 className="title">Thousand items</h6>
                <p>Explore a wide variety of products with thousands of items to choose from.</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
      <section>
        <div className="container my-5">
          <header className="mb-4">
            <h3 style={{ fontSize: "24px", fontFamily: "Arial, sans-serif", fontWeight: "bold" }}>Recommended</h3>
          </header>

          <div className="row">
            {products.slice(0, 4).map((product) => (
              <div key={product._id} className="col-lg-3 col-md-6 col-sm-6 d-flex">
                <Card className="w-100 my-2 shadow-2-strong">
                  <Card.Img
                    src={product.image}
                    className="card-img-top"
                    style={{ aspectRatio: "1 / 1" }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">${product.price}</p>
                    <div className="card-footer d-flex align-items-end pt-3 px-0 pb-0 mt-auto">
                      <Button className="btn btn-primary shadow-0 me-1" onClick={() => {
                        setCurrentProduct(product);
                        navigate("/productInfo");
                      }}>
                        Add to cart
                      </Button>
                      <Button
                        href="#!"
                        className="btn btn-light border px-2 pt-2 icon-hover"
                      >
                        <i className="fas fa-heart fa-lg text-secondary px-1"></i>
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
     <Footer/>
    </>
  );
}
