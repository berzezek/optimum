import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, Mail } from 'lucide-react';
import ParallaxSection from './ParallaxSection';
import { Translation } from '../types';

interface ContactProps {
  t: Translation;
}

const Contact: React.FC<ContactProps> = ({ t }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <ParallaxSection
      id="contact"
      className="py-24"
      backgroundImage="https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=1920"
      speed={0.1}
    >
      <div className="absolute inset-0" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 text-white"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            {t.contact.title}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 text-center text-white">
          {/* Телефоны */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-white/10 backdrop-blur-md p-10 rounded-2xl hover:bg-white/20 transition-all duration-300"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-amber-600 rounded-full mb-6">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div className="flex flex-col space-y-3">
              <a href={`tel:${t.contact.phone_1}`} className="text-lg font-semibold hover:underline">
                {t.contact.phone_1}
              </a>
              <a href={`tel:${t.contact.phone_2}`} className="text-lg font-semibold hover:underline">
                {t.contact.phone_2}
              </a>
            </div>
          </motion.div>

          {/* Почта */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md p-10 rounded-2xl hover:bg-white/20 transition-all duration-300"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-amber-600 rounded-full mb-6">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <a href={`mailto:${t.contact.email}`} className="text-lg font-semibold hover:underline block">
              {t.contact.email}
            </a>
          </motion.div>
        </div>

        {/* Кнопка */}
        {/* <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <motion.a
            href={`mailto:${t.contact.email}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-10 py-5 rounded-full text-xl font-semibold transition-colors shadow-lg"
          >
            {t.contact.getInTouch}
          </motion.a>
        </motion.div> */}
      </div>
    </ParallaxSection>
  );
};

export default Contact;
