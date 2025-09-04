import { useState } from "react";
import { LOGO_URL } from "../utils/Constant";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");

  // const LoginToggle = () => {
  //   setBtnName(btnName === "Login" ? "Logout" : "Login");
  // };

  //or use logic below

  const LoginToggle = () => {
    if (btnName === "Login") {
      setBtnName("Logout");
    } else {
      setBtnName("Login");
    }
  };

  return (
    <div className="header">
      <div className="logo">
        <img className="img-logo" src={LOGO_URL} alt="Logo" />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About us</li>
          <li>Contact us</li>
          <li>Cart</li>
          <button
            className="login"
            onClick={LoginToggle}
            style={{ color: btnName === "Logout" ? "red" : "black" }}
          >
            {btnName}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
