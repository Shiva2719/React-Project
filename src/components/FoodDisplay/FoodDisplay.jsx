import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import FoodCard from "./FoodCard";

function FoodDisplay({ category }) {
  const { food_list } = useContext(StoreContext);
  return (
    <div id="foodSection" className="mt-6">
      <h2 className="text-[#262626] max-[1050px]:text-xl  font-semibold text-[2vw]">
        Top dishesh near you{" "}
      </h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] mt-7.5 gap-x-7.5 gap-y-12">
        {food_list.map((food) => {
          if (category === "All" || category === food.category) {
           return <FoodCard
              key={food._id}
              id={food._id}
              name={food.name}
              image={food.image}
              price={food.price}
              description={food.description}
              category={food.category}
            />;
          }
        })}
      </div>
    </div>
  );
}

export default FoodDisplay;
