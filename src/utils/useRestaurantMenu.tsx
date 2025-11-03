import { useEffect, useState } from "react";
import { MENU_API } from "./Constant";

const useRestaurantMenu = (resId: any) => {
  const [resInfo, setResInfo] = useState<any>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      const data = await fetch(`${MENU_API}${resId}`);
      const json = await data.json();
      setResInfo(json.data);
    };

    fetchMenu();
  }, [resId]);

  return resInfo;
};

export default useRestaurantMenu;
