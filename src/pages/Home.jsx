import { useEffect, useState } from "react";
import { fetchMenuData } from "../services/api";
import CategoryTabs from "../components/CategoryTabs";
import DishCard from "../components/DishCard";

function Home() {
  const [categories, setCategories] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenuData()
      .then((restaurant) => {
        setCategories(restaurant.table_menu_list);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="p-4 text-gray-500">
        Menu loading…
      </div>
    );
  }

  const activeCategory = categories[activeIndex];

  return (
    <div>
      {/* Category Tabs */}
      <CategoryTabs
        categories={categories}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />

      {/* Dish List */}
      <div>
        {activeCategory.category_dishes.map((dish) => (
          <DishCard key={dish.dish_id} dish={dish} />
        ))}
      </div>
    </div>
  );
}

export default Home;
