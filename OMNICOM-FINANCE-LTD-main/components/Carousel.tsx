"use client"
import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

const images = [
  '/images/OM1.jpg',
  '/images/OM2.jpg',
  '/images/OM3.jpg',
  '/images/OM4.jpg',
  '/images/OM5.jpg',
  '/images/OM6.jpg',
];

const AutoCarousel: React.FC = () => {
  const controls = useAnimation();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const indexRef = useRef(0);
  const [hovering, setHovering] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const cycleImages = async () => {
    indexRef.current = (indexRef.current + 1) % images.length;
    setCurrentIndex(indexRef.current);
    await controls.start({ x: `-${indexRef.current * 100}%`, transition: { duration: 1 } });
  };

  useEffect(() => {
    if (!hovering) {
      intervalRef.current = setInterval(cycleImages, 3000); 
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hovering]);

  return (
    <div className="relative overflow-hidden rounded-lg flex flex-col justify-center align-middle items-center h-44 px-2 md:mx-12" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
      <motion.div
        className="flex"
        animate={controls}
        initial={{ x: 0 }}
        style={{ width: `${images.length * 100}%` }}
      >
        {images.map((src, index) => (
          <div key={index} className="w-full h-44 flex-shrink-0">
            <img src={src} alt={`Image ${index + 1}`} className="w-full h-full object-contain object-fit" />
          </div>
        ))}
      </motion.div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full ${index === currentIndex ? 'bg-yellow-500' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AutoCarousel;
