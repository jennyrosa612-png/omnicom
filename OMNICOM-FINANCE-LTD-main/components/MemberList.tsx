"use client"
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { faker } from '@faker-js/faker';

interface Member {
  level: 'PROFIT-GUARD' | 'WEALTH-GUARD';
  amount: number;
  name: string;
  email: string;
  time: string;
}

const generateMember = (level: 'PROFIT-GUARD' | 'WEALTH-GUARD'): Member => {
  const name = faker.person.fullName();
  const email = faker.internet.email();
  const maskedEmail = email.replace(/(^.{3})(.*)(@.*)/, '$1*****$3');
  
  const amount = level === 'PROFIT-GUARD' 
    ? faker.number.float({ min: 100, max: 5000 })
    : faker.number.float({ min: 3000, max: 10000 });

  return {
    level,
    amount,
    name,
    email: maskedEmail,
    time: faker.date.recent({ days: 1 }).toLocaleTimeString(),
  };
};

const generateMembers = (): Member[] => {
  const members: Member[] = [];
  
  // Generate 10 PROFIT-GUARD members
  for (let i = 0; i < 10; i++) {
    members.push(generateMember('PROFIT-GUARD'));
  }
  
  // Generate 10 WEALTH-GUARD members
  for (let i = 0; i < 10; i++) {
    members.push(generateMember('WEALTH-GUARD'));
  }
  
  return members.sort(() => Math.random() - 0.5);
};

const MemberList: React.FC = () => {
  const [members, setMembers] = useState<Member[]>(generateMembers());

  useEffect(() => {
    const interval = setInterval(() => {
      setMembers(generateMembers());
      toast.success('Verified investors list updated', {
        position: 'top-right',
      });
    }, 3600000); // Update every hour

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-2 md:mx-12 mb-4 shadow-md rounded-xl bg-yellow-300 bg-opacity-40 align-middle items-center flex flex-col justify-center p-4">
      <h1 className="text-sm md:text-2xl font-bold text-center mb-6 text-black">
        VERIFIED INVESTORS
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
        {members.map((member, index) => (
          <motion.div
            key={index}
            className="border p-4 rounded-lg shadow-lg bg-white"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`flex justify-between items-center mb-2 ${
              member.level === 'PROFIT-GUARD' 
                ? 'bg-orange-500' 
                : 'bg-yellow-500'
            } p-2 rounded-t-lg`}>
              <span className="text-white font-semibold text-xs md:text-sm">
                {member.level}
              </span>
              <span className="text-white font-semibold text-xs md:text-sm">
                ${member.amount.toFixed(2)}
              </span>
            </div>
            <div className="p-2">
              <p className="text-sm font-bold text-black truncate">{member.name}</p>
              <p className="text-gray-600 text-xs truncate">{member.email}</p>
              <p className="text-gray-500 text-xs">{member.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MemberList;
