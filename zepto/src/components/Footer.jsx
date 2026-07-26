import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10">
      {/* How it Works */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-center font-semibold text-lg mb-8">How it Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Open the app",
              desc: "Choose from over 7000 products across groceries, fruits, vegetables, snacks, beauty items & more",
              icon: "📱",
            },
            {
              title: "Place an order",
              desc: "Add your favourite items to the cart & avail the best offers",
              icon: "🛒",
            },
            {
              title: "Get free delivery",
              desc: "Experience lightning-fast speed & get all your items delivered in minutes",
              icon: "⚡",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200" />

      {/* Search Sections */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Trending */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Trending Searches</h3>

          <p className="text-sm text-gray-600 leading-7">
            <span className="font-medium text-gray-900">Categories:</span>
            Ice Creams | Sunscreen | Cold Beverages | Oats | Baby Shampoo |
            Yoga Mats
          </p>

          <p className="text-sm text-gray-600 leading-7">
            <span className="font-medium text-gray-900">Products:</span>
            OnePlus 13R | iPhone Cover | Coconut Water | Diet Coke | Hocco
            Ice Cream
          </p>

          <p className="text-sm text-gray-600 leading-7">
            <span className="font-medium text-gray-900">Brands:</span>
            O.B | Dermi Cool | Decathlon
          </p>
        </div>

        {/* Popular */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Popular Searches</h3>

          <p className="text-sm text-gray-600 leading-7">
            <span className="font-medium text-gray-900">Products:</span>
            Avocado | Strawberry | Beetroot | Bottle Gourd | Lemon | Dalchini |
            Blueberry | Papaya | Mushroom
          </p>

          <p className="text-sm text-gray-600 leading-7">
            <span className="font-medium text-gray-900">Brands:</span>
            Yakult | Fortune Oil | Fresho | Oreo | Urban Company
          </p>

          <p className="text-sm text-gray-600 leading-7">
            <span className="font-medium text-gray-900">Categories:</span>
            Grocery | Cigarettes | Chips | Fresh Fruits | Fresh Vegetables |
            Refined Oil | Paneer
          </p>
        </div>
      </div>

      <div className="border-t border-gray-200" />

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h3 className="font-semibold text-lg mb-6">Categories</h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 text-sm text-gray-700">
          {[
            "Fruits & Vegetables",
            "Atta, Rice, Oil & Dals",
            "Masala & Dry Fruits",
            "Sweet Cravings",
            "Frozen Food & Ice Creams",
            "Baby Food",
            "Dairy, Bread & Eggs",
            "Cold Drinks & Juices",
            "Snacks",
            "Meat, Fish & Eggs",
            "Breakfast & Sauces",
            "Tea, Coffee & More",
            "Biscuits",
            "Makeup & Beauty",
            "Bath & Body",
            "Cleaning Essentials",
            "Home Needs",
            "Electricals & Accessories",
            "Hygiene & Grooming",
            "Health & Baby Care",
            "Homegrown Brands",
            "Paan Corner",
          ].map((cat, i) => (
            <a key={i} href="#" className="hover:text-purple-600 transition">
              {cat}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200" />

      {/* Cities */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h3 className="font-semibold text-lg mb-4">Cities</h3>

        <p className="text-sm text-gray-600 leading-8">
          Agra | Ahmedabad | Amritsar | Bareilly | Bengaluru | Bhopal |
          Chandigarh | Chennai | Coimbatore | Dehradun | Delhi | Faridabad |
          Ghaziabad | Gurgaon | Hyderabad | Indore | Jaipur | Kanpur | Kochi |
          Kolkata | Lucknow | Mumbai | Mysuru | Nagpur | Noida | Patna | Pune |
          Surat | Vadodara | Varanasi | Vijayawada | Visakhapatnam
        </p>
      </div>

      <div className="border-t border-gray-200" />

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-4xl font-bold text-purple-600 mb-4">zepto</h2>

            <div className="flex gap-4 text-xl">
  <FaInstagram className="cursor-pointer hover:text-purple-600" />
  <FaXTwitter className="cursor-pointer hover:text-purple-600" />
  <FaFacebookF className="cursor-pointer hover:text-purple-600" />
  <FaLinkedinIn className="cursor-pointer hover:text-purple-600" />
</div>

            <p className="text-xs text-gray-500 leading-6">
              © Zepto Marketplace Private Limited
              <br />
              FSSAI Lic No: 11224999000872
            </p>
          </div>

          {/* Links 1 */}
          <div className="space-y-3 text-sm">
            <a href="#" className="block hover:text-purple-600">Home</a>
            <a href="#" className="block hover:text-purple-600">Delivery Areas</a>
            <a href="#" className="block hover:text-purple-600">Careers</a>
            <a href="#" className="block hover:text-purple-600">Customer Support</a>
            <a href="#" className="block hover:text-purple-600">Press</a>
            <a href="#" className="block hover:text-purple-600">Blog</a>
          </div>

          {/* Links 2 */}
          <div className="space-y-3 text-sm">
            <a href="#" className="block hover:text-purple-600">Privacy Policy</a>
            <a href="#" className="block hover:text-purple-600">Terms of Use</a>
            <a href="#" className="block hover:text-purple-600">Responsible Disclosure</a>
            <a href="#" className="block hover:text-purple-600">Sell on Zepto</a>
            <a href="#" className="block hover:text-purple-600">Deliver with Zepto</a>
            <a href="#" className="block hover:text-purple-600">Investor Relations</a>
          </div>

          {/* App Buttons */}
          <div>
            <h3 className="font-semibold mb-4">Download App</h3>

            <div className="space-y-4">
              <a
                href="#"
                className="flex items-center justify-center gap-3 border rounded-lg px-4 py-3 hover:bg-gray-50 transition"
              >
                <span className="text-xl">▶️</span>
                <div className="text-left">
                  <p className="text-xs text-gray-500">Get it on</p>
                  <p className="font-medium">Google Play</p>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center justify-center gap-3 border rounded-lg px-4 py-3 hover:bg-gray-50 transition"
              >
                <span className="text-xl">🍎</span>
                <div className="text-left">
                  <p className="text-xs text-gray-500">Download on the</p>
                  <p className="font-medium">App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;