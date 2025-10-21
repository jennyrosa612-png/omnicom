


// app/admin/admins/page.tsx
'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface Admin {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  profileImageUrl?: string;
  role: 'admin';
  createdAt: Date;
  hasBankDetails: boolean;
  hasWalletDetails: boolean;
}

export default function AdminsPage() {
  const queryClient = useQueryClient();

  const { data: admins, isLoading } = useQuery<Admin[]>({
    queryKey: ['admins'],
    queryFn: async () => {
      const res = await fetch('/api/admin/admins');
      if (!res.ok) throw new Error('Failed to fetch admins');
      return res.json();
    },
  });

  const resetToUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      const res = await fetch(`/api/admin/admins/${userId}/reset`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to reset admin');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admins'] });
      toast.success('Admin reset to user successfully');
    },
    onError: () => toast.error('Failed to reset admin'),
  });

  const columns = [
    { name: 'USER', uid: 'user' },
    { name: 'EMAIL', uid: 'email' },
    { name: 'PAYMENT METHODS', uid: 'payments' },
    { name: 'JOINED', uid: 'createdAt' },
    { name: 'ACTIONS', uid: 'actions' },
  ];

  const renderCell = (admin: Admin, columnKey: string) => {
    switch (columnKey) {
      case 'user':
        return (
          <div className="flex items-center gap-2">
            <img
              src={admin.profileImageUrl}
              alt={`${admin.firstName} ${admin.lastName}`}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-bold">{`${admin.firstName || ''} ${admin.lastName || ''}`}</p>
              <p className="text-sm text-gray-500">{admin.username || ''}</p>
            </div>
          </div>
        );
      case 'email':
        return <p>{admin.email}</p>;
      case 'payments':
        return (
          <div className="flex gap-2">
            <span className={`px-2 py-1 rounded-full text-sm ${admin.hasBankDetails ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
              Bank
            </span>
            <span className={`px-2 py-1 rounded-full text-sm ${admin.hasWalletDetails ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
              Wallet
            </span>
          </div>
        );
      case 'createdAt':
        return <p>{new Date(admin.createdAt).toLocaleDateString()}</p>;
      case 'actions':
        return (
          <button
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
            onClick={() => {
              if (window.confirm('Are you sure you want to reset this admin to user?')) {
                resetToUserMutation.mutate(admin.id);
              }
            }}
            disabled={resetToUserMutation.isPending}
          >
          {resetToUserMutation.isPending && resetToUserMutation.variables === admin.id 
  ? 'Resetting...' 
  : 'Reset to User'}

          </button>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto py-10"
    >
      <motion.div
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-yellow-500 p-6 rounded-lg mb-6"
      >
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-black">Admins Management</h1>
          <div className="text-sm text-gray-700">
            Total Admins: {admins?.length || 0}
          </div>
        </div>
      </motion.div>

      <motion.table
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full bg-white rounded-lg shadow"
      >
        <thead>
          <tr className="bg-black text-white">
            {columns.map((column) => (
              <th key={column.uid} className="px-6 py-3 text-left text-sm font-medium uppercase">
                {column.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {admins?.map((item) => (
            <motion.tr
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="hover:bg-gray-50 transition-colors"
            >
              {columns.map((column) => (
                <td key={column.uid} className="px-6 py-4">
                  {renderCell(item, column.uid)}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </motion.table>
    </motion.div>
  );
}