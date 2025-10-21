'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';

export default function InvestmentsPage() {
  const { data: usersData, isLoading } = useQuery({
    queryKey: ['users-investments'],
    queryFn: async () => {
      const res = await fetch('/api/admin/investments');
      if (!res.ok) {
        throw new Error('Failed to fetch users and investments');
      }
      return res.json();
    },
  });

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Investors</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {usersData?.users?.map((user, index) => (
          <motion.div 
            key={user.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">{user.firstName} {user.lastName}</h2>
              <p className="text-gray-600">{user.email}</p>
            </div>
          
          </motion.div>
        ))}
      </div>
    </div>
  );
}
