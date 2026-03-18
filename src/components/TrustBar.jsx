import React from 'react';
import { Truck, CreditCard, Headphones } from 'lucide-react';

const TrustBar = () => {
  const features = [
    {
      icon: <Truck className="text-primary" size={32} />,
      title: 'Free Shipping',
      subtitle: 'Free shipping for order above $180',
    },
    {
      icon: <CreditCard className="text-primary" size={32} />,
      title: 'Flexible Payment',
      subtitle: 'Multiple secure payment options',
    },
    {
      icon: <Headphones className="text-primary" size={32} />,
      title: '24x7 Support',
      subtitle: 'We support online all days',
    },
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-6 group hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-primary/10">
              {feature.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">{feature.title}</h3>
              <p className="text-text-secondary">{feature.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBar;
