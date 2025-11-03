// import { useRouteError } from "react-router-dom";

// const Error = () => {
//   const err = useRouteError();

//   return (
//     <div>
//       <h1>Oops! Something went wrong.</h1>
//       <p>Please try again later.</p>
//       <h1>
//         {(err as { status?: number; statusText?: string }).status}:
//         {(err as { status?: number; statusText?: string }).statusText}
//       </h1>
//     </div>
//   );
// };

// export default Error;

//or simple coding

import { useRouteError } from "react-router-dom";

const Error = () => {
  const error: any = useRouteError(); // keep it simple with "any"

  return (
    <div>
      <h1>Oops! Something went wrong.</h1>
      <p>Please try again later.</p>
      {error && (
        <h2>
          {error.status} : {error.statusText}
        </h2>
      )}
    </div>
  );
};

export default Error;
