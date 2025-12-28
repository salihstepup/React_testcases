// jest.config.js
/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "jsdom",

  // Force babel-jest to use both env + react presets on all JS/JSX files
  // transform: {
  //   "^.+\\.[jt]sx?$": [
  //     "babel-jest",
  //     {
  //       presets: [
  //         ["@babel/preset-env", { targets: { node: "current" } }],
  //         ["@babel/preset-react", { runtime: "automatic" }],
  //       ],
  //     },
  //   ],
  // },

  transform: {
    "^.+\\.[jt]sx?$": [
      "babel-jest",
      {
        presets: [
          ["@babel/preset-env", { targets: { node: "current" } }],
          ["@babel/preset-react", { runtime: "automatic" }],
          "@babel/preset-typescript", // 👈 add this line
        ],
      },
    ],
  },

  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: "coverage",
};

// So now the flow is:

// Jest sees Contact.test.js

// Sends it to babel-jest

// babel-jest uses:

// preset-env → handles import, arrow functions ✅

// preset-react → converts JSX ✅

// JSX becomes valid JavaScript

// Node runs the test → ✅ SUCCESS
// And we can use Jest DOM matchers like toBeInTheDocument() ✅
//is normal JavaScript — no JSX, no React — so Babel didn’t need preset-react for that test.

// ✅ Final takeaway (important for your future projects)

// When testing React with Jest, you always need this combo:

// ✅ babel-jest

// ✅ @babel/preset-env

// ✅ @babel/preset-react

// ✅ transform configured in jest.config.js

// If any one of these is missing, JSX tests will crash.
