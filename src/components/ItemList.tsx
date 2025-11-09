import { CDN_URL } from "../utils/Constant";

const ItemList = ({ items, dummyData }: any) => {
  //dummyData for testing prop drilling concept
  console.log("ItemList received dummyData:", dummyData); //for testing prop drilling concept
  return (
    <div>
      {items.map((item: any) => (
        <div
          key={item.card.info.id}
          className="p-2 m-2 border-b-2 border-gray-300 text-left flex justify-between"
        >
          <div className="w-9/12">
            <div className="py-2">
              <h3>{item.card.info.name}</h3>
              <span>
                {item.card.info.price / 100 ||
                  item.card.info.defaultPrice / 100}
              </span>
            </div>
            <p className="text-xs">{item.card.info.description}</p>
          </div>
          <div className="w-3/12 p-4">
            <div className="absolute">
              <button className="p-2 mx-16 rounded lg bg-black text-white shadow-lg">
                Add +
              </button>
            </div>
            <img src={CDN_URL + item.card.info.imageId} className="w-full" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
