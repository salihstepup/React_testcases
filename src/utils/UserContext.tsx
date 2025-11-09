// import { createContext } from "react";

import { createContext } from "react";

// const userContext = createContext({
//   loggedInUser: "Default User", // default value initialising here
// });

// export default userContext;

// utils/UserContext.tsx
export type UserContextType = {
  loggedInUser: string | undefined;
  setLoggedInUser?: React.Dispatch<React.SetStateAction<string | undefined>>;
};

const UserContext = createContext<UserContextType>({
  loggedInUser: undefined,
  setLoggedInUser: () => {},
});
export default UserContext;
