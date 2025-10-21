"use client"
import Loader from '@/app/loading';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useUserStats } from '@/hooks/useUserStats';

export function Cards() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const [currentIndex, setCurrentIndex] = useState(1); // Start with middle card (balance)
  const { data: userStats, isLoading, error } = useUserStats();

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 10000); // Auto-scroll every 5 seconds

    return () => clearInterval(interval);
  }, [currentIndex]);

  // Initialize carousel position
  useEffect(() => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.clientWidth / 3;
      controls.set({ x: -cardWidth }); // Center the middle card (index 1)
    }
  }, [controls]);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % 3;
    setCurrentIndex(nextIndex);
    animateToIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + 3) % 3;
    setCurrentIndex(prevIndex);
    animateToIndex(prevIndex);
  };

  const animateToIndex = (index: number) => {
    if (!carouselRef.current) return;
    
    const cardWidth = carouselRef.current.clientWidth / 3;
    const targetX = -index * cardWidth;
    
    controls.start({
      x: targetX,
      transition: { 
        type: 'spring', 
        stiffness: 300, 
        damping: 30,
        duration: 0.6
      }
    });
  };

  const handleDragEnd = (_: any, info: any) => {
    const carouselWidth = carouselRef.current?.clientWidth || 0;
    const cardWidth = carouselWidth / 3;
    const dragDistance = info.offset.x;
    const dragPercentage = dragDistance / cardWidth;
    
    if (Math.abs(dragPercentage) > 0.3) {
      if (dragPercentage > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    } else {
      animateToIndex(currentIndex);
    }
  };

  const getDragConstraints = (): { left: number; right: number } => {
    const carouselWidth = carouselRef.current?.clientWidth || 0;
    const cardWidth = carouselWidth / 3;
    return {
      left: -(cardWidth * 2),
      right: 0
    };
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-4">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 p-4">
        Failed to load user statistics
      </div>
    );
  }

  const formatCurrency = (value: string) => {
    return parseFloat(value || '0').toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const cards = [
    {
      title: "Total Invest",
      amount: formatCurrency(userStats?.totalInvestments || '0'),
      trend: userStats?.investmentCount || 0,
      trendLabel: "Active",
      bgImage: "/images/card3.jpg",
      trendColor: "text-green-500"
    },
    {
      title: "Total Balance",
      amount: formatCurrency(userStats?.balance || '0'),
      trend: "0.00",
      trendLabel: "Available",
      bgImage: "/images/card1.jpg",
      trendColor: "text-green-500"
    },
    {
      title: "Total Withdrawal",
      amount: formatCurrency(userStats?.totalWithdrawals || '0'),
      trend: userStats?.withdrawalCount || 0,
      trendLabel: "Completed",
      bgImage: "/images/card2.jpg",
      trendColor: "text-blue-500"
    }
  ];

  return (
    <div className="relative w-full overflow-hidden flex justify-center items-center">
      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {cards.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              animateToIndex(index);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentIndex === index ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      <motion.div
        ref={carouselRef}
        className="flex justify-center items-center space-x-4"
        drag="x"
        dragConstraints={getDragConstraints()}
        animate={controls}
        onDragEnd={handleDragEnd}
        dragElastic={0.1}
        dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
        whileTap={{ cursor: "grabbing" }}
        style={{ cursor: "grab" }}
      >
        {cards.map((card, index) => (
          <motion.div 
            key={index}
            className="min-w-[70vw] md:min-w-[30vw] lg:min-w-[25vw] max-w-xs bg-white rounded-2xl shadow-lg"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div 
              className="bg-cover bg-center text-white p-6 flex flex-col rounded-2xl justify-between min-h-[200px]"
              style={{
                backgroundImage: `url('${card.bgImage}')`
              }}
            >
              <div>
                <h3 className="text-2xl font-bold">{card.title}</h3>
                <div className="flex items-end justify-between mt-4">
                  <div>
                    <span className="text-4xl font-bold">{card.amount}</span>
                    <span className="text-lg font-medium ml-2">USDT</span>
                  </div>
                </div>
                <div className="flex items-center mt-2">
                  <svg
                    className={`w-4 h-4 ${card.trendColor}`}
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {index === 2 ? (
                      <>
                        <path d="M12 5v14" />
                        <path d="m19 12-7 7-7-7" />
                      </>
                    ) : (
                      <>
                        <path d="m5 12 7-7 7 7" />
                        <path d="M12 19V5" />
                      </>
                    )}
                  </svg>
                  <span className={`${card.trendColor} font-medium ml-1`}>{card.trend}</span>
                  <span className="text-lg font-medium ml-1">{card.trendLabel}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-all duration-200 z-10"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-all duration-200 z-10"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
