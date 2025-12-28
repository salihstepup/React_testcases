import { render, screen } from "@testing-library/react";
import RestaurantCard, { withpromotedLabel } from "../RestaurantCard";
import "@testing-library/jest-dom";
import UserContext from "../../utils/UserContext";
// import { testing } from "../../utils/mockData";
import { testing } from "../../utils/mockData"; //mock data yil 2 data ind athil testing matram edthu

//here we are just checking whether RestaurantCard component render with given props or not
it("should render RestaurantCard component with props", () => {
  console.log("blaa", testing); //to see the testing data in console
  // Pass a single restaurant object
  //render(<RestaurantCard resData={testing[0]} />); or
  render(
    <UserContext.Provider value={{ loggedInUser: "Test User" }}>
      <RestaurantCard resData={testing[0]} />
    </UserContext.Provider>
  );

  //or trying to find specific restaurant from the testing array like below

  //   const adil = testing.find((item) => item.info.name === "Adil Hotel");
  //   render(<RestaurantCard resData={adil} />);

  screen.debug(); //to see the rendered output in the console
  const restauranrName = screen.getByText("Adil Hotel");
  //const restaurantName = screen.getByText(/adil hotel/i);

  //   💡 Key rule:
  // ✔ When testing a single card (RestaurantCard)

  // Pass one object
  // 👉 mockList[0]

  // ✔ When testing a list (RestaurantList)

  // Pass the whole array
  // 👉 mockList

  expect(restauranrName).toBeInTheDocument();

  //   You passed: as an array in file
  // resData = [
  //   { info: { name: "Adil Hotel" } }
  // ]

  // Component expects: while giving {testing} only first object is passed
  // resData = { info: { name: "Adil Hotel" } }

  // Mismatch → nothing renders. thats why we want to check the shape of data properly. by using { testing[0]}

  // 🧠 Why didn’t screen.debug show anything?

  // Because the component tries:

  // const { name } = resData.info

  // But resData.info = undefined → probably early return or nothing selected to render => blank <div />.

  // 💡 How to always debug this

  // Add inside component temporarily:

  // console.log("resData inside card", resData);

  // Then run test – you’ll immediately see the shape.

  // 🔥 Key takeaway

  // Passing the correct data structure is more important than the values themselves.

  // Even if the text exists,
  // if the shape is wrong,
  // React will never render it.

  // Restaurant name
  expect(screen.getByText("Adil Hotel")).toBeInTheDocument();

  // Cuisines joined
  expect(
    screen.getByText("North Indian, Biryani, Tandoor")
  ).toBeInTheDocument();

  // Locality
  // expect(screen.getByText("Chhindwara Locality")).toBeInTheDocument();

  // User from context
  expect(screen.getByText(/User : Test User/)).toBeInTheDocument();
});

//test HOC with promotedlabel component

it("should render RestroCard with Promoted label when wrapped in HOC", () => {
  // Create the HOC-wrapped component
  const PromotedRestroCard = withpromotedLabel(RestaurantCard); //Because withpromotedLabel is a function that RETURNS A NEW component (wrapped component).

  //   You have original card:
  // RestaurantCard

  // You want a new version WITH “Promoted" text:
  // PromotedRestroCard

  // That’s exactly what the HOC does. anoother example below

  //   RestaurantCard = a normal car

  // withpromotedLabel() = function that adds a spoiler

  // PromotedRestroCard = car with spoiler

  // Render the HOC-wrapped component with test data, usercontext use akyond ath vech wrap cheyynm avdthe value ivde kodkanm check code below
  render(
    <UserContext.Provider value={{ loggedInUser: "Test User" }}>
      <PromotedRestroCard resData={testing[0]} />
    </UserContext.Provider>
  );

  // Check the promoted label
  const promotedLabel = screen.getByText(/Promoted/i);
  expect(promotedLabel).toBeInTheDocument();

  // Inner card should still render restaurant name
  expect(screen.getByText("Adil Hotel")).toBeInTheDocument();
});
