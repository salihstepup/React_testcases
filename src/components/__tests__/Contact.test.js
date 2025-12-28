import { render, screen } from "@testing-library/react";
import Contact from "../Contact";
import "@testing-library/jest-dom";

//describe block to group related test cases, or make multiple testcases into one
describe("Contact Test case merging in one testcase", () => {
  beforeAll(() => {
    console.log("Before all testcases in contact test");
  });
  afterAll(() => {
    console.log("After all testcases in contact test");
  });
  beforeEach(() => {
    console.log("Before each testcase in contact test");
  });
  afterEach(() => {
    console.log("After each testcase in contact test");
  });

  test("Should load contact us component", () => {
    render(<Contact />);
    const heading = screen.getByRole("heading");
    //Assertion
    expect(heading).toBeInTheDocument();
  });
  //it and test are same
  it("Should button inside contact comp", () => {
    render(<Contact />);
    const button = screen.getByRole("button");
    //or use getByText
    //const button = screen.getByText("Submit");
    //Assertion
    expect(button).toBeInTheDocument();
  });
  test("Should load input name inside contact comp", () => {
    render(<Contact />);
    const input = screen.getByPlaceholderText("name");
    //Assertion
    expect(input).toBeInTheDocument();
  });
  test("Should load input email inside contact comp", () => {
    render(<Contact />);
    const input = screen.getByPlaceholderText("email");
    //Assertion
    expect(input).toBeInTheDocument();
  });
  // test("Should load textarea inside contact comp", () => {
  //   render(<Contact />);
  //   const textarea = screen.getByPlaceholderText("message");
  //   //Assertion
  //   expect(textarea).toBeInTheDocument();
  // });
});

//normla testcase without describe block
test("should load 2 input fields", () => {
  render(<Contact />);

  //Querying
  const inputElements = screen.getAllByRole("textbox");
  console.log(inputElements.length); //we get 2

  //Assertion
  expect(inputElements.length).toBe(2); //becoz looking on 2 fields
  //or use expect(inputElements).toHaveLength(2);
  //or use expect(inputElements.length).toEqual(2);
  //or use expect(inputElements.length).not.toBe(3);
});
