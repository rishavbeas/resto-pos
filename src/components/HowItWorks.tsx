import { CheckCircle2 } from 'lucide-react';

const steps = [
  {
    title: 'Setup Your Menu',
    description: 'Add your categories, items, and taxes in minutes using our intuitive bulk-upload tool.',
  },
  {
    title: 'Train Your Staff',
    description: 'Our simple interface requires zero technical knowledge. Get your team ready in under an hour.',
  },
  {
    title: 'Go Live & Grow',
    description: 'Start taking orders and monitor your restaurant performance in real-time from any device.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-orange-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-16">
          3 Simple Steps to <span className="text-orange-600">Modernize</span> Your Restaurant
        </h2>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-orange-100 -z-10" />

          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center bg-white p-8 rounded-3xl shadow-sm border border-orange-100">
              <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-6">
                {index + 1}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center items-center gap-4 text-gray-700 font-medium">
          <CheckCircle2 className="text-green-500 w-5 h-5" />
          <span>No credit card required for demo</span>
        </div>
      </div>
    </section>
  );
}
