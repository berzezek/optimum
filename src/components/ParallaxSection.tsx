import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxSectionProps {
  children: React.ReactNode;
  className?: string;
  backgroundImage?: string;
  speed?: number;
  id?: string;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({
  children,
  className = '',
  backgroundImage,
  speed = 0.5,
  id
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 100}%`]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <section id={id} ref={ref} className={`relative overflow-hidden ${className}`}>
      {backgroundImage && (
        <motion.div
          className="absolute inset-0 w-full h-[120%] bg-cover bg-center bg-no-repeat will-change-transform"
          style={{
            y,
            opacity,
            backgroundImage: `url(${backgroundImage})`,
            backgroundAttachment: 'fixed'
          }}
        />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
};

export default ParallaxSection;