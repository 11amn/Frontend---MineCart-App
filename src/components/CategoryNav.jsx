function CategoryNav({ setCategory }) {
  const categories = [
    "Shirts",
    "Pants",
    "Accessories",
    "Mobiles",
    "Mobile Accessories",
  ];

  return (
    <div className="flex gap-6 bg-gray-800 text-white p-4 justify-center">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="hover:text-yellow-400"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryNav;