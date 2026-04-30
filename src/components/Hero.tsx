import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-50 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
          Automate Your <span className="text-orange-600">Restaurant Operations</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xl text-gray-600 mb-10 leading-relaxed">
          The all-in-one cloud-based POS system designed for modern cafes and restaurants.
          Manage billing, KOT, inventory, and analytics from anywhere.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Book Free Demo
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#pricing"
            className="flex items-center gap-2 bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-full text-lg font-semibold hover:border-orange-200 transition-all"
          >
            <Play className="w-5 h-5 text-orange-600 fill-orange-600" />
            View Pricing
          </a>
        </div>

        <div className="mt-16 relative">
          <div className="bg-white p-2 rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="aspect-video bg-gray-50 rounded-xl flex items-center justify-center border border-dashed border-gray-200">
               <span className="text-gray-400 font-medium">Interactive POS Dashboard Preview</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
