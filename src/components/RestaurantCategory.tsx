import { useState } from "react";
import ItemList from "./ItemList";

// type RestaurantCategoryProps = { //USE THID CONCEPT FOR TOGGLE CONCEPT
//   data: any;
//   showItems: boolean;
//   onToggle: () => void; // lifted-up toggle action from parent
// };

//or

// const RestaurantCategory = ({ data, showItems, onToggle }: RestaurantCategoryProps)
const RestaurantCategory = ({
  data,
  showItems,
  setShowIndex,
  dummyData,
}: any) => {
  //   const [showItems, setShowItems] = useState(false); //ee state parents aya restaurantmenuk kodkam ath ee childrelk props ayt pass chyth control chynm
  const handleClick = () => {
    //     setShowItems(!showItems); //ingne idam or direct onclickl callback aky kodkam , toggle featuren vendy or setshowitems(true) kodkam only for open
    // setShowIndex((prevIndex:any)=> (prevIndex === null ? 0 : null)); //if any category open aayittundengil ath close aakan , all category close aayittundengil first category open aakan or below u can do becoz parentl index pass chynd aa index vcht true and false nokum ath open avum
    setShowIndex();
    //  onClick = { onToggle }; // lifted-up toggle action from parent, ee concept use cheyyam mukalile concept toggle avan
  };

  return (
    <div>
      {/* Header for category */}
      <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4">
        <div
          className="flex justify-between cursor-pointer"
          onClick={handleClick}
        >
          <span className="font-bold text-lg">
            {data.title}({data.itemCards.length})
          </span>
          <span
            className={`transition-transform ${showItems ? "rotate-180" : ""}`}
          >
            ⬇️
          </span>
        </div>
        {/*  Accordian Item list for category, thzhe showitems indel mtram aan or true annel itemlist kanikan paadullu */}
        {showItems && <ItemList dummyData={dummyData} items={data.itemCards} />}
      </div>
    </div>
  );
};

export default RestaurantCategory;
