import { fireEvent, render, screen } from "@testing-library/react";
import Header from "../Header";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import appStore from "../../utils/appStore";

it("Should load header component with login button", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const loginbutton = screen.getByRole("button");
  //or use getByText
  //const loginbutton = screen.getByText("Login");

  //or if there are multiple button and want to check specific button
  //const loginbutton = screen.getAllByRole("button").find(button => button.textContent === "Login");
  //or use getByRole with name option
  //const loginbutton = screen.getByRole("button", {name: "Login"});
  //Assertion
  expect(loginbutton).toBeInTheDocument();
});

it("Should render header component with a cart items 0", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const cartitems = screen.getByText("Cart - (3 items)"); //items 0 aanengil cart - (0 items) aayirikum nmml ivde 3 aan so given as 3

  expect(cartitems).toBeInTheDocument();
});

//we can add more testcases like checking for logo, home link, about link etc
//or we can check regex also by screen.getByText(/cart - \(\d+ items\)/i) or screen.getByText(/cart - \(3 items\)/i)
//\d+ means any digit one or more times or simply add /cart/ it will check for cart word in the document and passed the test

//Note: Since Header.tsx is a TSX file, we need to ensure that our Jest configuration supports TypeScript.
//This typically involves adding @babel/preset-typescript to the Babel presets in jest.config.js.
//Make sure your jest.config.js has the necessary configuration to handle TypeScript files.

it("Should render header component with a cart items 0", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const cartitems = screen.getByText(/Cart/); //using regex to check for cart word in the document

  expect(cartitems).toBeInTheDocument();
});
it("Should Vhange login button to logout onclick", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const loginbutton = screen.getByRole("button", { name: "Login" });
  //or use getByText
  //const loginbutton = screen.getByText("Login");

  //click event noka aan fireevent use chynne
  fireEvent.click(loginbutton); //simulating click event on login button, after click it should change to logout button athinte code thazhe check chyyn ind
  //login click chytal logout aakum athan thzhe test cheyyune

  const logoutbutton = screen.getByRole("button", { name: "Logout" });
  expect(logoutbutton).toBeInTheDocument();
});
