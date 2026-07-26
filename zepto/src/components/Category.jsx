import { useState } from "react";
import { categories } from "./data";

const Category = () => {
  const [selected, setSelected] = useState(categories[0]);

  return (
    <div className="w-full bg-gray-50">

      {/* Secondary Header */}
      <div className="bg-white border-b border-gray-200 overflow-x-auto scrollbar-hide sticky top-20 z-20">
        <div className="flex whitespace-nowrap gap-8 px-6 h-14 items-center text-gray-700 font-medium">

          <button className="text-purple-600 border-b-2 border-purple-600 pb-1">
            All
          </button>

          <button className="hover:text-purple-600 cursor-pointer">Cafe</button>
          <button className="hover:text-purple-600 cursor-pointer">Home</button>
          <button className="hover:text-purple-600 cursor-pointer">Toys</button>
          <button className="hover:text-purple-600 cursor-pointer">Fresh</button>
          <button className="hover:text-purple-600 cursor-pointer">Electronics</button>
          <button className="hover:text-purple-600 cursor-pointer">Mobiles</button>
          <button className="hover:text-purple-600 cursor-pointer">Beauty</button>
          <button className="hover:text-purple-600 cursor-pointer">Fashion</button>
          <button className="hover:text-purple-600 cursor-pointer">Grocery</button>
          <button className="hover:text-purple-600 cursor-pointer">Frozen Food</button>

        </div>
      </div>

      {/* Category Images */}
      <div className="flex overflow-x-auto gap-5 p-4 bg-white scrollbar-hide">

        {categories.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelected(item)}
            className={`flex flex-col items-center min-w-[110px] pb-2 transition cursor-pointer ${
              selected.id === item.id
                ? "border-b-4 border-purple-600"
                : "hover:border-b-4 hover:border-purple-300"
            }`}
          >
            <img
              src={item.icon}
              alt={item.name}
              className="w-20 h-20 rounded-xl object-cover shadow"
            />

            <p className="text-sm font-semibold mt-2 text-center">
              {item.name}
            </p>
          </button>
        ))}

      </div>

      {/* Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 p-6">

        {selected.products.length > 0 ? (
          selected.products.map((product) => (
            <div
              key={product.id}
              className="bg-white border rounded-xl p-4 hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-contain"
              />

              <h3 className="mt-3 font-semibold">
                {product.name}
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                {product.weight}
              </p>

              <div className="flex justify-between items-center mt-3">
                <span className="font-bold text-lg">
                  ₹{product.price}
                </span>

                <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">
                  ADD
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-20">
            No products available
          </div>
        )}

      </div>

    </div>
  );
};

export default Category;