import { Zap, TrendingUp, Gift, Tag } from 'lucide-react';
import { Card } from '@/components/ui/card';

const deals = [
  {
    icon: Zap,
    title: 'Flash Deals',
    subtitle: 'Up to 80% OFF',
    gradient: 'from-yellow-400 to-orange-500',
  },
  {
    icon: TrendingUp,
    title: 'Top Offers',
    subtitle: 'Best Selling Products',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    icon: Gift,
    title: 'Special Deals',
    subtitle: 'Limited Time Only',
    gradient: 'from-pink-400 to-rose-500',
  },
  {
    icon: Tag,
    title: 'Super Saver',
    subtitle: 'Extra 10% Cashback',
    gradient: 'from-purple-400 to-indigo-500',
  },
];

export default function DealSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {deals.map((deal, idx) => (
        <Card
          key={idx}
          className={`bg-gradient-to-r ${deal.gradient} rounded-xl p-6 text-white border-0 shadow-lg hover:shadow-2xl transition-all cursor-pointer hover:scale-105 duration-300`}
        >
          <deal.icon className="w-10 h-10 mb-3 drop-shadow-lg" />
          <h3 className="text-2xl font-bold mb-1 drop-shadow-md">{deal.title}</h3>
          <p className="text-sm drop-shadow-sm">{deal.subtitle}</p>
        </Card>
      ))}
    </div>
  );
}