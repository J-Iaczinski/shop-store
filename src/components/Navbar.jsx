import {
  CircleUser,
  Search,
  ShoppingBag,
} from 'lucide-react';

export function Navbar() {
  return (
    <nav className="bg-gray-0">
      <div
        className="mx-auto w-full max-w-[1400px] px-10 py-6
                flex items-center justify-between gap-2"
      >
        <p className="text-4xl font-extrabold cursor-pointer">
          SHOP.CO
        </p>

        <div>
          <ul className="flex gap-4 items-center px-3 font-medium">
            <li>Shop</li>
            <li>On Sale</li>
            <li>New Arrivals</li>
            <li>Brands</li>
          </ul>
        </div>

        <div className="flex flex-1 items-center bg-gray-100 px-4 py-3 rounded-full gap-2">
          <Search size={24} />
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full bg-transparent px-3 outline-none"
          />
        </div>

        <div className="flex items-center pl-4 gap-4">
          <ShoppingBag
            size={24}
            className="cursor-pointer"
          />
          <CircleUser className="cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}
