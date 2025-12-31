import { useCart } from "../context/CartContext";

function DishCard({ dish }) {
  const {
    dish_id,
    dish_name,
    dish_price,
    dish_calories,
    dish_image,
    dish_Availability,
    addonCat,
    dish_Type,
    dish_description,
  } = dish;

  const { cart, addItem, removeItem } = useCart();
  const quantity = cart[dish_id] || 0;

  const isVeg = dish_Type === 2;

  return (
    <div className="p-4 border-b">
      {/* indicator | content | calories+image */}
      <div className="grid grid-cols-[24px_1fr_auto] gap-x-4 items-start">

        {/* COLUMN 1: Veg / Non-veg indicator */}
        <div className="pt-1">
          <span
            className={`w-4 h-4 border flex items-center justify-center ${
              isVeg ? "border-green-600" : "border-red-600"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isVeg ? "bg-green-600" : "bg-red-600"
              }`}
            />
          </span>
        </div>

        {/* COLUMN 2: Dish content */}
        <div>
          <h3 className="text-sm font-bold">
            {dish_name}
          </h3>

          <p className="text-sm font-medium text-gray-700 mt-1">
            SAR {dish_price}
          </p>

          {dish_description && (
            <p className="text-xs text-gray-500 mt-1 leading-snug">
              {dish_description}
            </p>
          )}

          {/* Quantity buttons */}
          {dish_Availability && (
            <div className="mt-3">
              <div className="flex items-center bg-green-600 text-white rounded-full px-3 py-1 w-fit">
                <button
                  onClick={() => removeItem(dish_id)}
                  disabled={quantity === 0}
                  className="text-lg font-bold px-2 disabled:opacity-40"
                >
                  –
                </button>

                <span className="min-w-[20px] text-center text-sm">
                  {quantity}
                </span>

                <button
                  onClick={() => addItem(dish_id)}
                  className="text-lg font-bold px-2"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Customization  +/-  */}
          {addonCat?.length > 0 && (
            <p className="text-xs text-red-500 mt-2">
              Customizations available
            </p>
          )}

          {!dish_Availability && (
            <p className="text-xs text-red-600 mt-2">
              Not available
            </p>
          )}
        </div>

        {/* COLUMN 3: Calories + Image */}
        <div className="flex items-start gap-4">
          <p className="text-sm font-medium text-black whitespace-nowrap pt-1">
            {dish_calories} calories
          </p>

          <img
            src={dish_image}
            alt={dish_name}
            className="w-20 h-20 rounded-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default DishCard;
