import { render, screen, act } from "@testing-library/react";
import RestaurantMenu from "../RestaurantMenu";
import Header from "../Header";
import Cart from "../Cart";
import { resList } from "../../utils/mockData";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom"; // Importing jest-dom for better assertions

// Mocking useOnlineStatus to always return true
// This is to avoid the need for an actual online status check during tests

jest.mock("../../utils/useOnlineStatus", () => jest.fn(() => true)); // Mocking useOnlineStatus to always return true

global.fetch = jest.fn(() =>
  // Mocking fetch API, you can customize the data as needed, here is an example
  // Mocking the response object ,fetch always return promise that promise resolves or return json that again gives a function and returns a promise then it resolves the data
  //or we can use  {}, curly bracker and return keyword , but here we are using arrow function () parentheses to return directly
  Promise.resolve({
    json: () => Promise.resolve(resList), //resList is mock data
    //here also we are using arrow function () parentheses to return directly not using {}, curly bracker and return keyword
  })
);

it("should load restaurantMenu component on clicking the restaurant card", async () => {
  await act(async () => {
    render(
      <BrowserRouter>
        {" "}
        //wrapping with BrowserRouter because we are using Link in Header and
        RestaurantMenu
        <Provider store={appStore}>
          //wrapping RestaurantMenu with Provider because we are using
          useSelector in RestaurantMenu, we are using redux so need to wrap with
          Provider //Provider needs store prop to pass the store object
          //wrapping Header also because in Header we are using cart items from
          redux store
          <Header />
          <RestaurantMenu /> //ethoke component aan effect avua athoke ivde
          renderl add aknnm
          <Cart /> //Cart component to check if the cart is empty or not
        </Provider>
      </BrowserRouter>
    );

    //Wait for the restaurant name to appear after fetch completes
    const accordianHeader = screen.getByText("Biriyani (5)"); // Example accordian header text
    expect(accordianHeader).toBeInTheDocument();

    // Simulate clicking the accordian to expand it
    fireEvent.click(accordianHeader);

    // Now check if a specific menu item is displayed after expanding
    const menuItem = screen.getAllByTestId("foodItems").length; // Accessing the  menu item using the test ID given in ItemList component
    expect(menuItem).toBe(5); // Assuming there are 5 items in the Biriyani category in the mock data

    expect(screen.getByText("Cart - 0")).toBeInTheDocument(); // Check if the cart shows 0 in Header before adding any items

    const addbtn = screen.getAllByRole("button", { name: "Add +" }); // Accessing the  Add + button using the role, add button indo nokan aan ith
    fireEvent.click(addbtn[0]); // Simulate clicking the first Add + button, frst matram  check chyyan ivde ath click akyal header value change  avum athond render chymbo header component add aknm
    expect(screen.getByText("Cart - 1")).toBeInTheDocument(); // Check if the cart shows 1 in Header  after adding or after clicking items
    // Check if the Add + button is present for each item in the Biriyani category
    // Here we are checking if the Add + button is present for each item in the Biriyani category
    // If we change the number of items in the Biriyani category in the mock data, this test will fail

    fireEvent.click(addbtn[1]); // Simulate clicking the second Add + button
    expect(screen.getByText("Cart - 2")).toBeInTheDocument(); // Check if the cart shows 2 in Header after adding another item

    fireEvent.click(addbtn[2]); // Simulate clicking the third Add + button
    expect(screen.getByText("Cart - 3")).toBeInTheDocument(); // Check if the cart shows 3 in Header after adding another item

    fireEvent.click(addbtn[3]); // Simulate clicking the fourth Add + button
    expect(screen.getByText("Cart - 4")).toBeInTheDocument(); // Check if the cart shows 4 in Header after adding another item

    fireEvent.click(addbtn[4]); // Simulate clicking the fifth Add + button
    expect(screen.getByText("Cart - 5")).toBeInTheDocument(); // Check if the cart shows 5 in Header after adding another item

    // Check if the Add + button is present for each item in the Biriyani category
    // Here we are checking if the Add + button is present for each item in the Biriyani category
    // If we change the number of items in the Biriyani category in the mock data, this test will fail
    //expect(addbtn.length).toBe(5); // Assuming there are 5 items with Add + button in the Biriyani category in the mock data
    //or we can use expect(addbtn).toHaveLength(5);
    //or we can use expect(addbtn.length).toEqual(5);
    //or we can use expect(addbtn.length).not.toBe(6);
    expect(addbtn.length).toBe(5); // Assuming there are 5 items with Add + button in the Biriyani category in the mock data
    //assertions for the cart component
    expect(screen.getAllByTestId("foodItems").length).toBe(7); // Check if there are 5 food items in the Biriyani category now it is wrong it is 7 actually because ,
    //here we are checking cart count and food items count, so it is 7 because we are adding 5 items in the cart and 2 items in the food items, so total 7 items so there are 2 items in cart and 5 items in food items
    // If we change the number of items in the Biriyani category in the mock data, this test will fail

    //clicking on clear cart button in cart component
    const clearCartButton = screen.getByRole("button", { name: "Clear Cart" });
    fireEvent.click(clearCartButton); // Simulate clicking the Clear Cart button
    //by clicking on clear item 2 things happen , one is food items count will be 5 and cart count will be 0
    expect(screen.getByText("Cart - 0")).toBeInTheDocument(); // Check if the cart shows 0 in Header after clearing the cart
    expect(screen.getAllByTestId("foodItems").length).toBe(5); // Check if there are 5 food items in the Biriyani category after clearing the cart
  });
});
