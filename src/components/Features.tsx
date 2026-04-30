import { ClipboardList, LayoutGrid, Package, BarChart3, Clock, Smartphone } from 'lucide-react';

const features = [
  {
    title: 'Digital KOT',
    description: 'Send orders instantly from table to kitchen. Reduce errors and speed up service.',
    icon: ClipboardList,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Table Management',
    description: 'Visual floor map to manage bookings, table occupancy, and guest turnover.',
    icon: LayoutGrid,
    color: 'bg-red-50 text-red-600',
  },
  {
    title: 'Inventory Tracking',
    description: 'Real-time stock alerts, recipe costing, and automated purchase orders.',
    icon: Package,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Real-time Analytics',
    description: 'Deep insights into sales, top-selling items, and staff performance from anywhere.',
    icon: BarChart3,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Fast Billing',
    description: 'Generate invoices in seconds with support for multiple payment modes and GST.',
    icon: Clock,
    color: 'bg-red-50 text-red-600',
  },
  {
    title: 'Cloud Access',
    description: 'Monitor your business operations remotely via our secure mobile-ready dashboard.',
    icon: Smartphone,
    color: 'bg-amber-50 text-amber-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-bold tracking-wide uppercase text-sm mb-3">Powerful Features</h2>
          <p className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Everything you need to <span className="text-orange-600">scale</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/5 transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
