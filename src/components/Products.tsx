import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Wine, Sparkles, Crown, Grape } from 'lucide-react';
import ParallaxSection from './ParallaxSection';
import { Translation } from '../types';

interface ProductsProps {
  t: Translation;
}

const Products: React.FC<ProductsProps> = ({ t }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const products = [
    {
      icon: Wine,
      title: t.products.redWines,
      image: 'https://images.pexels.com/photos/774455/pexels-photo-774455.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-red-700 to-red-900'
    },
    {
      icon: Grape,
      title: t.products.whiteWines,
      image: 'https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-amber-500 to-amber-700'
    },
    {
      icon: Sparkles,
      title: t.products.sparklingWines,
      image: 'https://images.pexels.com/photos/1407847/pexels-photo-1407847.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-emerald-600 to-emerald-800'
    },
    {
      icon: Crown,
      title: t.products.premiumWines,
      image: 'https://images.pexels.com/photos/1407848/pexels-photo-1407848.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-amber-700 to-amber-900'
    }
  ];

  return (
    <ParallaxSection
      id="products"
      className="py-20"
      backgroundImage="https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=1920"
      speed={0.2}
    >
      <div className="absolute inset-0 bg-white/60" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 text-gray-900"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t.products.title}
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            {t.products.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-0 group-hover:opacity-80 transition-opacity duration-300`} />
              <div className="relative p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-full mb-4 group-hover:bg-white transition-colors">
                  <product.icon className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white transition-colors">
                  {product.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </ParallaxSection>
  );
};

export default Products;