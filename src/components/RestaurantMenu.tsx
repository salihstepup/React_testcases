import { useEffect } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { MENU_API } from "../utils/Constant";
import { useState } from "react";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
  // const [resInfo, setResInfo] = useState<any>(null);
  const { resId } = useParams();
  console.log(resId);

  const resInfo = useRestaurantMenu(resId);

  // useEffect(() => {
  //   fetchMenu();
  // }, []);

  // const fetchMenu = async () => {
  //   const data = await fetch(`${MENU_API}${resId}`);
  //   const json = await data.json();
  //   console.log(json);
  //   setResInfo(json.data);
  // };

  if (resInfo === null) return <Shimmer />;

  const { name, cuisines, costForTwoMessage } =
    resInfo?.cards[0]?.card?.card?.info;

  //resInfo?.cards[2]?.card?.card?.info
  const { itemCards } =
    resInfo?.cards[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card;

  console.log(itemCards);

  return (
    <div className="menu">
      <h1>{name}</h1>
      <p>
        {cuisines.join(", ")} - {costForTwoMessage}
      </p>
      <h2>Menu</h2>
      <ul>
        {itemCards.map((item: any) => (
          <li key={item.card.info.id}>
            {item.card.info.name} -{"Rs."}
            {item.card.info.price / 100 || item.card.info.defaultPrice / 100}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantMenu;
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import Shimmer from "./Shimmer";
// import { MENU_API } from "../utils/Constant";

// const RestaurantMenu = () => {
//   const [resInfo, setResInfo] = useState<any>(null);
//   const { resId } = useParams();

//   useEffect(() => {
//     fetchMenu();
//   }, []);

//   const fetchMenu = async () => {
//     try {
//       const data = await fetch(`${MENU_API}${resId}`);
//       const json = await data.json();
//       console.log("API response 👉", json);
//       setResInfo(json.data);
//     } catch (err) {
//       console.error("Error fetching menu", err);
//     }
//   };

//   if (!resInfo) return <Shimmer />;

//   // ✅ restaurant info
//   const restaurantInfo = resInfo?.cards?.find(
//     (c: any) =>
//       c.card?.card?.["@type"] ===
//       "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
//   )?.card?.card?.info;

//   const { name, cuisines, costForTwoMessage } = restaurantInfo || {};

//   // ✅ menu items (look for itemCards inside REGULAR card group)
//   const menuCards = resInfo?.cards?.find(
//     (c: any) => c.groupedCard?.cardGroupMap?.REGULAR
//   )?.groupedCard?.cardGroupMap?.REGULAR?.cards;

//   const itemCards = menuCards
//     ?.map((c: any) => c.card?.card?.itemCards)
//     .flat()
//     .filter(Boolean);

//   return (
//     <div className="menu">
//       <h1>{name}</h1>
//       <p>
//         {cuisines?.join(", ")} - {costForTwoMessage}
//       </p>

//       <h2>Menu</h2>
//       {itemCards?.length ? (
//         <ul>
//           {itemCards.map((item: any) => (
//             <li key={item.card.info.id}>
//               {item.card.info.name} - Rs.
//               {item.card.info.price / 100 || item.card.info.defaultPrice / 100}
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No items found</p>
//       )}
//     </div>
//   );
// };

// export default RestaurantMenu;
