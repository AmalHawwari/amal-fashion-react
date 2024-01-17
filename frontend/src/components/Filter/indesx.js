import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../Header";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { userContext } from "../../App";


export const Filter = () => {
//   const { sortBy } = useParams();
  const [sortedData, setSortedData] = useState([]);
  const { currentProduct, setCurrentProduct, sortBy } = useContext(userContext);
  const navigate = useNavigate()
  // Get data for the selected category when component mounts.
  useEffect(() => {
    axios
      .get(`http://localhost:5000/products/sort/${sortBy}`)
      .then((response) => {
        console.log("sorted Data", response.data);
        setSortedData(response.data.products);
      })
      .catch((err) => {
        console.error("Error getting sorted products", err);
      });
  }, []);

  return (
    <div>
      <Header />
      <section>
        <div className="container my-5">
          <header className="mb-4">
            <h3 className="">{sortBy}</h3>
          </header>
          <div className="row">
            {sortedData[0] == null ? (
              <h3 className="">There is no sorted Items {category}</h3>
            ) : (
              categoryData.map((product) => (
                <div
                  key={product._id}
                  className="col-lg-3 col-md-6 col-sm-6 d-flex"
                >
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
                        <Button
                          className="btn btn-primary shadow-0 me-1"
                          onClick={() => {
                            setCurrentProduct(product);
                            navigate("/productInfo");
                          }}
                        >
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
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
