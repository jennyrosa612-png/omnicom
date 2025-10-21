
'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardIcon } from 'lucide-react';
import React, { ReactNode } from 'react';

// Types and Interfaces
type DepositStatus = 'pending' | 'failed' | 'successful';
type DepositType = 'wallet' | 'bank';
type DepositStatusRecord = Record<string, DepositStatus>;

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
}

interface Deposit {
  id: string;
  userId: string;
  amount: number;
  type: DepositType;
  status: DepositStatus;
  senderWalletAddress?: string;
  senderAccountName?: string;
  senderAccountNumber?: string;
  proofImageUrl?: string;
  transactionDate: Date;
  processedAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  user: User;
}

const columns = [
  { name: 'USER', uid: 'user' },
  { name: 'AMOUNT', uid: 'amount' },
  { name: 'TYPE', uid: 'type' },
  { name: 'STATUS', uid: 'status' },
  { name: 'DATE', uid: 'date' },
  { name: 'ACTIONS', uid: 'actions' },
];

// Custom hook for localStorage
const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
};

export default function DepositsPage() {
  const [selectedDeposit, setSelectedDeposit] = useState<Deposit | null>(null);
  const queryClient = useQueryClient();
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [depositStatuses, setDepositStatuses] = useLocalStorage<DepositStatusRecord>('depositStatuses', {});

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard');
    } catch {
      toast.error('Failed to copy');
    }
  };

  const { data: deposits, isLoading } = useQuery<Deposit[]>({
    queryKey: ['deposits'],
    queryFn: async () => {
      const res = await fetch('/api/admin/deposits');
      if (!res.ok) throw new Error('Failed to fetch deposits');
      return res.json();
    },
  });

  const confirmDepositMutation = useMutation({
    mutationFn: async (depositId: string) => {
      setProcessingId(depositId);
      const res = await fetch(`/api/admin/deposits/${depositId}/confirm`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to confirm deposit');
      return res.json();
    },
    onSuccess: (_, depositId) => {
      setProcessingId(null);
      const newDepositStatuses = {
        ...depositStatuses,
        [depositId]: 'successful' as DepositStatus
      };
      setDepositStatuses(newDepositStatuses);
      queryClient.invalidateQueries({ queryKey: ['deposits'] });
      toast.success('Deposit confirmed successfully');
    },
    onError: (_, depositId) => {
      setProcessingId(null);
      const newDepositStatuses = {
        ...depositStatuses,
        [depositId]: 'failed' as DepositStatus
      };
      setDepositStatuses(newDepositStatuses);
      toast.error('Failed to confirm deposit');
    },
  });
  
  const rejectDepositMutation = useMutation({
    mutationFn: async ({ depositId, reason }: { depositId: string; reason: string }) => {
      setProcessingId(depositId);
      const res = await fetch(`/api/admin/deposits/${depositId}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason }),
      });
      if (!res.ok) throw new Error('Failed to reject deposit');
      return res.json();
    },
    onSuccess: (_, { depositId }) => {
      setProcessingId(null);
      const newDepositStatuses = {
        ...depositStatuses,
        [depositId]: 'failed' as DepositStatus
      };
      setDepositStatuses(newDepositStatuses);
      queryClient.invalidateQueries({ queryKey: ['deposits'] });
      toast.success('Deposit rejected successfully');
    },
    onError: () => {
      setProcessingId(null);
      toast.error('Failed to reject deposit');
    },
  });
  
  

  const renderCell = (deposit: Deposit, columnKey: keyof Deposit | 'actions' | 'date') => {
    const isProcessing = processingId === deposit.id;
  switch (columnKey) {
      case 'user':
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-yellow-500">
              <img src={deposit.user.profileImageUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-medium text-white">{`${deposit.user.firstName || ''} ${deposit.user.lastName || ''}`}</p>
              <p className="text-sm text-yellow-500">{deposit.user.email}</p>
            </div>
          </div>
        );
      case 'amount':
        return <div className="text-white">${deposit.amount.toLocaleString()}</div>;
      case 'type':
        return <div className="text-white capitalize">{deposit.type}</div>;
      case 'status':
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${
            deposit.status === 'pending'
              ? 'bg-yellow-500 text-black'
              : deposit.status === 'successful'
              ? 'bg-green-500 text-white'
              : 'bg-red-500 text-white'
          }`}>
            {deposit.status}
          </span>
          
        );
        case 'date':
        return <div className="text-white">{new Date(deposit.transactionDate).toLocaleDateString()}</div>;
      case 'actions':
        return (
          <div className="flex gap-2">
          {deposit.status === 'pending' && (
            <>
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to confirm this deposit?')) {
                    confirmDepositMutation.mutate(deposit.id);
                  }
                }}
                className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600 transition-colors disabled:opacity-50"
                disabled={deposit.status !== 'pending'}
              >
                {isProcessing && confirmDepositMutation.isPending ? 'Confirming...' : 'Confirm'}
              </button>
              <button
                onClick={() => {
                  const reason = window.prompt('Enter rejection reason:');
                  if (reason) {
                    rejectDepositMutation.mutate({ depositId: deposit.id, reason });
                  }
                }}
                className="px-4 py-2 bg-red-500 text-black rounded hover:bg-red-600 transition-colors disabled:opacity-50"
                disabled={deposit.status !== 'pending'}
              >
                {isProcessing && rejectDepositMutation.isPending ? 'Rejecting...' : 'Reject'}
              </button>
            </>
          )}
          <button
            onClick={() => setSelectedDeposit(deposit)}
            className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition-colors"
          >
            Details
          </button>
        </div>
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center align-middle items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 bg-black min-h-screen"
    >
      <motion.div
        className="overflow-x-auto rounded-lg border border-yellow-500"
        initial={{ y: 20 }}
        animate={{ y: 0 }}
      >
        <table className="w-full">
          <thead className="bg-yellow-500">
            <tr>
              {columns.map((column) => (
                <th key={column.uid} className="px-4 py-3 text-left text-black font-medium">
                  {column.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {deposits?.map((deposit, index) => (
              <motion.tr
                key={deposit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-yellow-500/20"
              >
                {columns.map((column) => (
                  <td key={column.uid} className="px-4 py-3">
                    {renderCell(deposit, column.uid as keyof Deposit | 'actions')}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <AnimatePresence>
        {selectedDeposit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-black p-6 rounded-lg border border-yellow-500 max-w-md w-full mx-4"
            >
              <h2 className="text-xl font-bold text-yellow-500 mb-4">Deposit Details</h2>
              <div className="grid grid-cols-2 gap-4 text-white">
                <DetailItem label="Amount" value={`$${selectedDeposit.amount.toLocaleString()}`} />
                <DetailItem label="Type" value={selectedDeposit.type} className="capitalize" />
                <DetailItem
                  label="Status"
                  value={
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      depositStatuses[selectedDeposit.id] === 'pending'
                        ? 'bg-yellow-500 text-black'
                        : depositStatuses[selectedDeposit.id] === 'successful'
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}>
                      {depositStatuses[selectedDeposit.id] || selectedDeposit.status}
                    </span>
                  }
                />
                <DetailItem
                  label="Transaction Date"
                  value={new Date(selectedDeposit.transactionDate).toLocaleString()}
                />

                {selectedDeposit.type === 'bank' && (
                  <>
                    <DetailItem label="Account Name" value={selectedDeposit.senderAccountName} />
                    <DetailItem label="Account Number" value={selectedDeposit.senderAccountNumber} />
                  </>
                )}

                {selectedDeposit.type === 'wallet' && (
                  <div className="col-span-2">
                    <div className="font-semibold text-yellow-500 mb-2">Wallet Details</div>
                    <div className="flex items-center gap-2 text-white">
                      <span className="font-semibold">Address:</span>
                      <span className="break-all flex-1">{selectedDeposit.senderWalletAddress || '-'}</span>
                      {selectedDeposit.senderWalletAddress && (
                        <button 
                          onClick={() => handleCopy(selectedDeposit.senderWalletAddress!)} 
                          className="p-1 hover:bg-yellow-500/20 rounded"
                          title="Copy wallet address"
                        >
                          <ClipboardIcon className="w-4 h-4 text-yellow-500" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {selectedDeposit.notes && (
                  <DetailItem label="Notes" value={selectedDeposit.notes} className="col-span-2" />
                )}

                {selectedDeposit.proofImageUrl && (
                  <div className="col-span-2">
                    <div className="font-semibold text-yellow-500 mb-2">Proof of Payment</div>
                    <div className="bg-gray-900 rounded-lg p-4">
                      <img
                        src={selectedDeposit.proofImageUrl}
                        alt="Proof of Payment"
                        className="max-w-full h-auto rounded-lg border border-yellow-500/20"
                        style={{ maxHeight: '400px' }}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={() => setSelectedDeposit(null)}
                  className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface DetailItemProps {
  label: string;
  value: ReactNode;
  className?: string;
}

const DetailItem = ({ label, value, className = '' }: DetailItemProps) => (
  <div className={className}>
    <div className="font-semibold text-yellow-500">{label}</div>
    <div>{value}</div>
  </div>
);