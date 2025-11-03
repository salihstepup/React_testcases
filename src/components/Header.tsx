import { useState } from "react";
import { LOGO_URL } from "../utils/Constant";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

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
  const onlineStatus = useOnlineStatus(); //custom hooks
  return (
    <div className="flex justify-between shadow-lg sm:bg-white  lg:bg-white-100">
      <div className="logo">
        <Link to="/">
          <img className="w-56" src={LOGO_URL} alt="Logo" />
        </Link>
        {/* <img className="img-logo" src={LOGO_URL} alt="Logo" /> */}
      </div>
      <div className="flex items-center">
        {/* <h1 className="text-3xl font-bold underline">Hello world!</h1> */}
        <ul className="flex space-x-10 font-bold text-gray-500  mr-10">
          <li>Online Status: {onlineStatus ? "✅" : "🔴"}</li>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About us</Link>
          </li>
          <li>
            <Link to="/contact">Contact us</Link>
          </li>
          <li>
            <Link to="/grocery">Grocery</Link>
          </li>
          <li>
            <Link to="/cart">Cart</Link>
          </li>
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
