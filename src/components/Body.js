import RestroCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurant] = useState([]);
  const [filteredRestaurants, setfilteredRestaurants] = useState([]);
  const [selectText, setSelectText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch("https://pastebin.com/raw/0QcdEDBL");
    const json = await data.json();
    const list =
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;
    setListOfRestaurant(list);
    setfilteredRestaurants(list);
  };

  const Restrofilter = () => {
    const filter = listOfRestaurants.filter(
      (item) => item.info?.avgRating > 4.5
    );
    setfilteredRestaurants(filter);
  };

  const SearchList = () => {
    let filteredsearch = listOfRestaurants.filter((e) =>
      e.info?.name?.toLowerCase().includes(selectText.toLowerCase())
    );

    setfilteredRestaurants(filteredsearch);
  };

  // ✅ Reset automatically when user clears search
  useEffect(() => {
    if (selectText.trim() === "") {
      setfilteredRestaurants(listOfRestaurants);
    }
  }, [selectText, listOfRestaurants]);

  //   User clears text → useEffect detects empty input and resets to full list automatically.

  // User types new text (without pressing Search yet) → full list is visible again, then they can search again with the button.

  // ✅ Show shimmer if API not loaded OR search has no results
  // if (listOfRestaurants.length === 0) {
  //   return <Shimmer />;
  // }

  return listOfRestaurants.length == 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="searchbar">
        <div className="search">
          <input
            type="text"
            value={selectText}
            onChange={(e) => setSelectText(e.target.value)}
          />
        </div>
        <div className="search-btn">
          <button onClick={SearchList}>Search</button>
        </div>
        <div className="rated-btn">
          <button onClick={Restrofilter}> Top Rated Restro</button>
        </div>
      </div>

      <div className="card-container">
        {filteredRestaurants.length === 0 ? (
          <Shimmer /> // ✅ shimmer when no matching results
        ) : (
          filteredRestaurants.map((item, index) => (
            <RestroCard key={index} resData={item} />
          ))
        )}
      </div>
    </div>
  );
};

export default Body;
