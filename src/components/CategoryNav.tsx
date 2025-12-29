import { Smartphone, Shirt, Home, Tv, BookOpen, Baby, Dumbbell, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = [
  { name: 'Electronics', icon: Smartphone, slug: 'electronics', color: 'text-blue-600' },
  { name: 'Fashion', icon: Shirt, slug: 'fashion', color: 'text-pink-600' },
  { name: 'Home & Furniture', icon: Home, slug: 'home', color: 'text-green-600' },
  { name: 'Appliances', icon: Tv, slug: 'appliances', color: 'text-purple-600' },
  { name: 'Books', icon: BookOpen, slug: 'books', color: 'text-orange-600' },
  { name: 'Toys', icon: Baby, slug: 'toys', color: 'text-yellow-600' },
  { name: 'Sports', icon: Dumbbell, slug: 'sports', color: 'text-red-600' },
  { name: 'Gifts', icon: Gift, slug: 'gifts', color: 'text-rose-600' },
];

export default function CategoryNav() {
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category.slug}
              className="flex flex-col items-center space-y-1 hover:text-blue-600 transition-colors group min-w-[80px] px-2"
            >
              <div className={`p-2 rounded-full bg-gray-50 group-hover:bg-blue-50 transition-colors ${category.color}`}>
                <category.icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}