import "./App.css";
import React from "react";

///Restaurant app

//header
//- logo,
//- menu items
//body
//- search
//-resto card
//-food descritption
//footer
//-address details

//command z => undo, mac
//control z => undo , windows
//command shift z => redo, mac
//control shift z => redo,windows
//shift+alt+arrow up/down => windows
//shift+option+arrow up/down => mac

const Header = () => (
  <div className="header">
    <div className="logo">
      <img
        className="img-logo"
        src="https://images.seeklogo.com/logo-png/37/1/food-logo-png_seeklogo-379050.png"
      />
    </div>
    <div className="nav-items">
      <ul>
        <li>Home</li>
        <li>About us</li>
        <li>Contact us</li>
        <li>Cart</li>
      </ul>
    </div>
  </div>
);

const RestroCard = () => {
  return (
    <div className="card">
      <div className="food">
        <img
          className="food-image"
          src="https://www.licious.in/blog/wp-content/uploads/2022/06/chicken-hyderabadi-biryani-01-750x750.jpg"
        />
      </div>
      <div className="food-desc">
        <h2>Meghana foods</h2>
        <p>Rating : 4.3</p>
        <p>South indian</p>
      </div>
    </div>
  );
};
const Body = () => {
  return (
    <div className="body">
      <div className="searchbar">
        <div className="search">
          <input></input>
        </div>
        <div className="search-btn">
          <button>Search</button>
        </div>
      </div>
      <div className="card-container">
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
        <RestroCard />
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; 2025 FoodZone. All rights reserved.</p>
      <div className="footer-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms</a>
        <a href="#">Contact</a>
      </div>
    </footer>
  );
};
const App = () => {
  return (
    <div className="app">
      <Header />
      <Body />
      <Footer />
    </div>
  );
};

export default App;
