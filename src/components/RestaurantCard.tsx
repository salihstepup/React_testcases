import React from "react";

import { CDN_URL } from "../utils/Constant";

const RestroCard = ({ resData }: any) => {
  // const { resData } = props;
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
    <div className="flex flex-col m-4 p-4 w-60  shadow-lg hover:bg-gray-300 rounded-lg bg-gray-100">
      <div className="food">
        <img
          className="rounded-md"
          src={CDN_URL + cloudinaryImageId}
          alt={name}
        />
      </div>
      <div className="food-desc">
        <h2 className="font-bold py-2">{name}</h2>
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
