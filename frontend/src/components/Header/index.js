import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../../App";
import Login from "../Login";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDoorOpen } from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";

import {
  MDBContainer,
  MDBNavbar,
  MDBNavbarBrand,
  MDBNavbarToggler,
  MDBIcon,
  MDBNavbarNav,
  MDBNavbarItem,
  MDBNavbarLink,
  MDBBtn,
  MDBDropdown,
  MDBDropdownToggle,
  MDBDropdownMenu,
  MDBDropdownItem,
  MDBCollapse,
} from "mdb-react-ui-kit";
//import style
import "./style.css";

export default function Header() {
  const [openBasic, setOpenBasic] = useState(false);
  const navigate = useNavigate();
  // const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("isLoggedIn"));

  const { setName, setSortBy, sortBy } = useContext(userContext);
  const logOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
    // setIsLoggedIn(false);
    let timerInterval;
    Swal.fire({
      title: "Logging Out!",
      html: "You are logging out",
      timer:1500,
      timerProgressBar: true,
      didOpen: () => {
        Swal.showLoading();
        // const timer = Swal.getPopup().querySelector("b");
        timerInterval = setInterval(() => {
          // timer.textContent = `${Swal.getTimerLeft()}`;
        }, 1000);
      },
      willClose: () => {
        clearInterval(timerInterval);
      },
    }).then((result) => {
      /* Read more about handling dismissals below */
      if (result.dismiss === Swal.DismissReason.timer) {
        console.log("I was closed by the timer");
      }
    });
  };

  return (
    <MDBNavbar expand="lg" light bgColor="light navColor">
      <MDBContainer fluid>
        <MDBNavbarBrand
          onClick={() => {
            navigate("/");
          }}
        >
          <img
            src={
              "https://res.cloudinary.com/dhgpwshhe/image/upload/v1705318260/Amal_s_Fashion_logo_zizhrt.png"
            }
            height={"43"}
            width={"50"}
            alt="Logo"
            role="button"
          />
        </MDBNavbarBrand>

        <MDBNavbarToggler
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
          onClick={() => setOpenBasic(!openBasic)}
        >
          <MDBIcon icon="bars" fas />
        </MDBNavbarToggler>

        <MDBCollapse navbar open={openBasic}>
          <MDBNavbarNav className="mr-auto mb-2 mb-lg-0 gap-5">
            <MDBNavbarItem>
              <MDBNavbarLink
                active
                aria-current="page"
                href="http://localhost:3000/Women's%20Clothing"
              >
                Women's Clothes
              </MDBNavbarLink>
            </MDBNavbarItem>
            <MDBNavbarItem>
              <MDBNavbarLink href="http://localhost:3000/Accessories">
                Accessories
              </MDBNavbarLink>
            </MDBNavbarItem>

            <MDBNavbarItem>
              <MDBDropdown>
                <MDBDropdownToggle tag="a" className="nav-link" role="button">
                  Filter
                </MDBDropdownToggle>
                <MDBDropdownMenu>
                  <MDBDropdownItem
                    link
                    href="http://localhost:3000/products/sort/nameAsc"
                    onClick={() => {
                      setSortBy("nameAsc");
                    }}
                  >
                    Collection From A - Z
                  </MDBDropdownItem>
                  <MDBDropdownItem
                    link
                    href="http://localhost:3000/products/sort/nameDesc"
                    onClick={() => {
                      setSortBy("nameDesc");
                    }}
                  >
                    Collection From Z - A
                  </MDBDropdownItem>
                  <MDBDropdownItem
                    link
                    href="http://localhost:3000/products/sort/priceHighToLow"
                    onClick={() => {
                      setSortBy("priceHighToLow");
                    }}
                  >
                    Price From High To Low
                  </MDBDropdownItem>
                  <MDBDropdownItem
                    link
                    href="http://localhost:3000/products/sort/priceLowToHigh"
                    onClick={() => {
                      setSortBy("priceLowToHigh");
                    }}
                  >
                    Price From Low To High
                  </MDBDropdownItem>
                </MDBDropdownMenu>
              </MDBDropdown>
            </MDBNavbarItem>
          </MDBNavbarNav>

          <form className="d-flex input-group">
            <input
              type="search"
              className="form-control"
              placeholder="Search"
              aria-label="Search"
              onChange={(e) => {
                localStorage.setItem("name", e.target.value);
                setName(e.target.value);
              }}
            />
            <MDBBtn
              color="dark"
              onClick={() => {
                navigate("/products/search");
              }}
            >
              Search
            </MDBBtn>

            {localStorage.getItem("isLoggedIn") ? (
              <FontAwesomeIcon
                icon={faDoorOpen}
                className="mx-3 h3"
                title="Logout"
                onClick={() => {
                  logOut();
                }}
              />
            ) : (
              <MDBIcon
                fas
                icon="user"
                className="mx-3 h3"
                role="button"
                title="Login"
                onClick={() => navigate("/login")}
              />
            )}
            <MDBIcon fas icon="heart" className="mx-3 h3" title="Favorite" />
            <MDBIcon
              fas
              icon="shopping-cart"
              className="mx-3 h3"
              role="button"
              title="Cart"
              onClick={() => {
                localStorage.getItem("isLoggedIn")
                  ? navigate("/cart")
                  : navigate("/login");
              }}
            />
          </form>
        </MDBCollapse>
      </MDBContainer>
    </MDBNavbar>
  );
}
