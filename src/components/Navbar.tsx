import Link from 'next/link';
import { Utensils } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Utensils className="h-8 w-8 text-orange-600" />
            <span className="text-xl font-bold text-gray-900">RestoCloud</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-gray-600 hover:text-orange-600 transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-gray-600 hover:text-orange-600 transition-colors">How It Works</Link>
            <Link href="#contact" className="text-gray-600 hover:text-orange-600 transition-colors">Contact</Link>
            <Link
              href="#contact"
              className="bg-orange-600 text-white px-5 py-2 rounded-full font-medium hover:bg-orange-700 transition-colors"
            >
              Book Demo
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
