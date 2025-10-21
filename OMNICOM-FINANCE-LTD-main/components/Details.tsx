"use client"
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Building2, PiggyBank, WalletCards } from 'lucide-react';

const Details: React.FC = () => {
  return (
    <div className="p-4 md:p-2 md:mx-12 mx-2 bg-yellow-500 bg-opacity-40 shadow-md text-black text-center rounded-md">
      <div className="flex justify-between items-center mb-3">
      <Link href="/deposit">
      <motion.div
          className="flex items-center space-x-2 p-2 md:p-4 flex-col align-middle justify-center rounded-lg shadow-md cursor-pointer bg-yellow-500 text-white "
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <WalletCards className="md:h-6 md:w-6 h-4 w-4 " />
          <span className=' font-bold text-xs md:text-md'>Deposit</span>
        </motion.div>
        </Link>
        <Link href="/investment">
        <motion.div
          className="flex items-center space-x-2 p-2 md:p-4 flex-col align-middle justify-center rounded-lg shadow-md cursor-pointer bg-yellow-500 text-white"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
           <Building2 className="md:h-6 md:w-6 h-4 w-4 " />
          <span className=' font-bold text-xs md:text-md'>Investment</span>
        </motion.div>
        </Link>
        <Link href="/withdrawal">
        <motion.div
          className="flex items-center space-x-2 p-2 md:p-4 flex-col align-middle justify-center rounded-lg shadow-md cursor-pointer bg-yellow-500 text-white"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
               <PiggyBank className="md:h-6 md:w-6 h-4 w-4 " />
          <span className=' font-bold text-xs md:text-md' >Withdrawal</span>
        </motion.div>
        </Link>
      </div>
      <div className=' flex flex-col align-middle justify-center items-center '>
        <img src="/images/govuk.png" alt="Descriptive Alt Text" className="w-[100%] h-24  rounded-lg shadow-md" />
      </div>
    </div>
  );
};

export default Details;
