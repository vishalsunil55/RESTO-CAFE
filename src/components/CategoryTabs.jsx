function CategoryTabs({ categories, activeIndex, setActiveIndex }) {
  return (
    <div className="border-b bg-white overflow-x-auto hide-scrollbar-mobile">
      <div className="flex w-max px-4 md:px-8">
        {categories.map((cat, index) => (
          <button
            key={cat.menu_category_id}
            onClick={() => setActiveIndex(index)}
            className={`py-4 mr-8 md:mr-16 lg:mr-52 text-base font-medium whitespace-nowrap ${
              activeIndex === index
                ? "text-red-600 border-b-2 border-red-600"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {cat.menu_category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryTabs;
