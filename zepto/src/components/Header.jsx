import {
  Search,
  User,
  ShoppingCart,
  ChevronDown,
  Menu,
} from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Top Header */}
      <div className="max-w-[1500px] mx-auto px-4 lg:px-8 h-20 flex items-center justify-between gap-5">

        {/* Mobile Menu */}
        <button className="lg:hidden">
          <Menu size={28} />
        </button>

        {/* Logo + Location */}
        <div className="flex items-center gap-5">

          {/* Logo */}
          <h1 className="text-4xl font-bold text-purple-600">
            zepto
          </h1>

          {/* Location */}
          <div className="hidden md:block">
            <p className="font-bold text-lg">
              ⚡ Delivery in minutes*
            </p>

            <button className="flex items-center text-gray-600 text-sm hover:text-black">
              Select Location
              <ChevronDown size={16} className="ml-1" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 hidden md:flex">
          <div className="relative w-full">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder='Search for "kurkure"'
              className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Login & Cart */}
        <div className="flex items-center gap-6">

          <Link
  to="/signup"
  className="cursor-pointer transition-all duration-300 hover:text-purple-600 hover:scale-105"
>
  <button className="flex flex-col items-center text-sm cursor-pointer">
    <User size={26} />
    <span className="hidden sm:block">Login</span>
  </button>
</Link>

          <button className="relative flex flex-col items-center text-sm">
            <ShoppingCart size={28} />
            <span className="hidden sm:block">Cart</span>

            <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              0
            </span>
          </button>

        </div>

      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search products..."
            className="w-full h-12 border rounded-lg pl-10 outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      {/* Categories */}
      <nav className="border-t border-gray-200 overflow-x-auto scrollbar-hide">
        <div className="max-w-[1500px] mx-auto flex whitespace-nowrap gap-8 px-4 lg:px-8 h-16 items-center text-gray-700 font-medium">

          <button className="text-purple-600 border-b-2 border-purple-600 pb-1">
            All
          </button>

          <button>Cafe</button>
          <button>Home</button>
          <button>Toys</button>
          <button>Fresh</button>
          <button>Electronics</button>
          <button>Mobiles</button>
          <button>Beauty</button>
          <button>Fashion</button>
          <button>Grocery</button>
          <button>Frozen Food</button>

        </div>
      </nav>
    </header>
  );
};

export default Header;