import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { restaurantService } from "../services/restaurantService"; 
import { useCart } from "../context/CartContext";
import formatPrice from "../utils/formatPrice";

export default function FoodDetail() {
  const { id } = useParams();
  const [food, setFood] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    (async () => {
      const data = await restaurantService.getFoodById(id);
      setFood(data);
    })();
  }, [id]);

  if (!food) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <img src={food.image} alt={food.name} className="w-full h-64 object-cover rounded-xl" />
      <h1 className="text-2xl font-semibold">{food.name}</h1>
      <p className="text-gray-600">{food.description}</p>
      <div className="flex items-center justify-between">
        <div className="text-xl font-bold">{formatPrice(food.price)}</div>
        <button onClick={() => addToCart(food)} className="btn btn-primary">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
