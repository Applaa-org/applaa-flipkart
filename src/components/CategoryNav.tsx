import { Link } from '@tanstack/react-router';
import { Smartphone, Laptop, Tv, Home, Shirt, Watch, BookOpen, Baby } from 'lucide-react';

const categories = [
  { name: 'Electronics', icon: Smartphone, slug: 'electronics' },
  { name: 'Fashion', icon: Shirt, slug: 'fashion' },
  { name: 'Home & Furniture', icon: Home, slug: 'home' },
  { name: 'Appliances', icon: Tv, slug: 'appliances' },
  { name: 'Books', icon: BookOpen, slug: 'books' },
  { name: 'Toys', icon: Baby, slug: 'toys' },
];

export default function CategoryNav() {
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`/category/${category.slug}`}
              className="flex flex-col items-center space-y-1 hover:text-blue-600 transition-colors group"
            >
              <category.icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">{category.name}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}