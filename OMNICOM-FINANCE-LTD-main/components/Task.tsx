"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface TaskProps {
  imageSrc: string;
  taskName: string;
  amount: number;
  status: 'Unlock' | 'Locked';
}

const Task: React.FC<TaskProps> = ({ imageSrc, taskName, amount, status }) => {
  return (
    <motion.div
      className="flex items-center p-4 border rounded-lg shadow-lg mb-4"
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex flex-row gap-5 align-middle items-start text-start ">
      <div className="relative w-24 h-24 mx-2">
        <img src={imageSrc} alt={taskName} className="w-full h-full object-cover rounded-full" />
        <img src="https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/lock-removebg-preview.png" alt="key" className="absolute inset-0 w-full h-full object-cover opacity-50" />
      </div>
      <div className=" flex flex-col gap-3 mx-2">
      <h3 className="text-xl font-serif font-bold text-black ">{taskName}</h3>
      <Link href="/task">
      <button className="bg-gold-500 text-white py-1 px-3 rounded-lg mb-2 flex flex-col w-32">
        <p className={`items-center text-${status === 'Unlock' ? 'green' : 'red'}-500 text-red-600 font-bold text-md`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </p>
     <p className=' text-sm align-bottom'>{amount} USD</p>   
        </button>
      </Link>
      </div>
      </div>

    </motion.div>
  );
};

export default Task;
