// import { render, act } from "@testing-library/react";
// //import { act } from "react-dom/test-utils";
// import Body from "../Body";
// import { resList } from "../../utils/mockData";
// import "@testing-library/jest-dom";
// import { screen } from "@testing-library/react";
// global.fetch = jest.fn(() => {
//   // Mocking fetch API, you can customize the data as needed, here is an example
//   return Promise.resolve({
//     // Mocking the response object ,fetch always return promise that promise resolves or return json that again a function and returns a promise then it resolves the data
//     json: () => {
//       return Promise.resolve(resList); //resList is mock data
//     },
//   });
// });

// it("Should render the body component with search component", async () => {
//   //await act(async () => render(<Body />)
//   render(<Body />);
//   //import { render, act } from "@testing-library/react";
//   //Deprecated act import	Remove or import from @testing-library/react
//   //Unnecessary act	render() already wraps it

//   //   When should you actually use act?

//   // Only when:

//   // You manually trigger state updates

//   // Or you call async functions outside render
//   // Wait until something appears AFTER state update
//   const searchInput = await screen.findByPlaceholderText("Search");
//   expect(searchInput).toBeInTheDocument();
// });
import { render, screen, act } from "@testing-library/react";
import Body from "../Body";
import { resList } from "../../utils/mockData";
import { BrowserRouter } from "react-router-dom";

jest.mock("../../utils/useOnlineStatus", () => jest.fn(() => true)); // Mocking useOnlineStatus to always return true

global.fetch = jest.fn(() =>
  // Mocking fetch API, you can customize the data as needed, here is an example
  // Mocking the response object ,fetch always return promise that promise resolves or return json that again gives a function and returns a promise then it resolves the data

  Promise.resolve({
    json: () => Promise.resolve(resList), //resList is mock data
  })
);

it("Should search res list for burger text input", async () => {
  await act(async () => {
    // Wrapping render in act to handle state updates in Body component
    //using await act async to wait for all the promises to resolve before moving ahead if using async use await always
    render(
      <BrowserRouter>
        <Body />
      </BrowserRouter>
    );
  });

  const cardsbeforesearch = screen.getAllByTestId("resCard");
  expect(cardsbeforesearch.length).toBe(15); // Initial render should show all 15 restaurants from mock data

  //expect(cards.length).toBe(15); // Initial render should show all 15 restaurants from mock data
  const searchInput = await screen.getByRole("button", { name: "Search" });

  const inputElement = screen.getByTestId("search-input"); // Accessing the input element using the test ID given in body component
  fireEvent.change(inputElement, { target: { value: "Pizza" } }); // Simulate user typing "Pizza" in the search input, here using fireevent to change the value of input box
  fireEvent.click(searchInput); // Simulate clicking the search button

  //screen should load only those restaurants which have pizza in their name

  const cardsAftersearch = screen.getAllByTestId("resCard"); // Get all restaurant cards after search, this id given in div of restaurant card component

  expect(cardsAftersearch.length).toBe(2); // Assuming there are 2 restaurants with "Pizza" in their name in the mock data, if we change the number the test will fail
  //expect(searchInput).toBeInTheDocument();
});

it("Should filter top rated restaurants", async () => {
  await act(async () => {
    render(
      <BrowserRouter>
        <Body />
      </BrowserRouter>
    );
  });

  const cardsbeforefilter = screen.getAllByTestId("resCard");
  expect(cardsbeforefilter.length).toBe(15); // Initial render should show all 15 restaurants from mock data

  //expect(cards.length).toBe(15); // Initial render should show all 15 restaurants from mock data
  const filterButton = screen.getByRole("button", {
    name: "Top Rated Restro",
  });
  fireEvent.click(filterButton); // Simulate clicking the filter button
  //screen should load only those restaurants which have rating more than 4,
  // here not using input box so no need of fireevent onchange as we are directly clicking the button no use of input box

  const cardsAfterfilter = screen.getAllByTestId("resCard"); // Get all restaurant cards after filtering
  //assertion code below
  expect(cardsAfterfilter.length).toBe(15); // Assuming all 15 restaurants are top rated in the mock data
});
