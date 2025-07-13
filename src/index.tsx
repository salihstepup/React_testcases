import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
//import { App } from './App'; //it is used for named exports
import App from "./App"; //for default export must

let container = document.getElementById("app")!; // ! is non-null assertion operator in TypeScript., to avoid getting error or null
let root = createRoot(container);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
