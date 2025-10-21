"use client"
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface ActivityProps {
  imageSrc: string;
  activity: string;
  note: string;
  link: string;
}

const Activity: React.FC<ActivityProps> = ({ imageSrc, activity, note, link }) => {
  return (
    <motion.div
      className="flex items-center bg-white   p-4 border rounded-lg shadow-lg mb-4"
      whileHover={{ scale: 1.05 }}
    >
      <img src={imageSrc} alt={activity} className="w-16 h-16 mr-4 rounded-full" />
      <div className="flex-grow">
        <h3 className="text-xl font-semibold text-black">{activity}</h3>
        <p className="text-gray-600">{note}</p>
        <Link href={link}>
          <p className="text-blue-500 hover:underline">View Activity</p>
        </Link>
      </div>
    </motion.div>
  );
};

export default Activity;
