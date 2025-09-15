import React from 'react';
import { Wine, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Translation } from '../types';

interface FooterProps {
  t: Translation;
}

const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/OPTIMUM_distribution_Wines&More_logo_for_DarkBackground.png"
                alt="Optimum Distribution"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-gray-400 leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">{t.contact.title}</h3>
            <div className="space-y-2 text-gray-400">
              {/* <p>{t.contact.address}</p> */}
              <p>{t.contact.phone_1}</p>
              <p>{t.contact.phone_2}</p>
              {/* <p>{t.contact.email}</p> */}
              {/* <p>{t.contact.workingHours}</p> */}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Optimum Distribution. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;