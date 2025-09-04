// import { CDN_URL } from "../utils/Constant";
// const RestroCard = (props) => {
//   const { resData } = props;

//   const {
//     // cloudinaryImageId,
//     name,
//     avgRating,
//     cuisines,
//     costForTwo,
//     //deliveryTime,
//   } = resData?.info;

//   return (
//     <div className="card">
//       <div className="food">
//         <img
//           className="food-image"
//           src={CDN_URL}
//           //cloudinaryImageId
//           alt={name}
//         />
//       </div>
//       <div className="food-desc">
//         <h2>{name}</h2>
//         <p>{cuisines.join(",")}</p>
//         <h5>{avgRating}stars</h5>
//         <h4>${costForTwo / 100}FOR TWO</h4>
//       </div>
//     </div>
//   );
// };

// export default RestroCard;

import { CDN_URL } from "../utils/Constant";

const RestroCard = ({ resData }) => {
  if (!resData || !resData.info) {
    return null; // or a loader
  }

  const {
    name,
    avgRating,
    cuisines,
    costForTwo,
    locality,
    cloudinaryImageId,
    sla,
  } = resData?.info;

  return (
    <div className="card">
      <div className="food">
        <img
          className="food-image"
          src={CDN_URL + cloudinaryImageId}
          alt={name}
        />
      </div>
      <div className="food-desc">
        <h2>{name}</h2>
        <p>{cuisines?.join(", ")}</p>
        <h5>{locality}</h5>

        <h5>{avgRating} ⭐</h5>
        <h4>{costForTwo}</h4>
        <h3>{sla?.deliveryTime} minutes</h3>
      </div>
    </div>
  );
};

export default RestroCard;
