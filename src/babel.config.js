// module.exports = {
//   presets: [["@babel/preset-env", { targets: { node: "current" } }]],
//   presets: [["@babel/preset-react", { runtime: "automatic" }]], //runtime: "automatic" it is cmplsry to work

//   //   preset-env → handles modern JS (import, arrow functions, etc.)

//   // preset-react → handles JSX (<Contact />)

//   // runtime: "automatic" → works well with React 17+ (no need to manually import React in every file)
// };

// babel.config.js
module.exports = {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
  ],
};
