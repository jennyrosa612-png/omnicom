'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardIcon } from 'lucide-react';
import { FaCopy } from 'react-icons/fa';

interface Withdrawal {
  id: string;
  userId: string;
  amount: number;
  type: 'wallet' | 'bank';
  status: 'pending' | 'completed' | 'rejected';
  paymentMethodId: string;
  processedAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  user: {
    email: string;
    firstName?: string;
    lastName?: string;
    profileImageUrl?: string;
    walletAddress?: string;
    walletProvider?: string;
    bankName?: string;
    accountNumber?: string;
    accountHolderName?: string;
  };
  paymentMethod: {
    type: 'bank' | 'wallet';
    accountHolderName?: string;
    bankName?: string;
    accountNumber?: string;
    walletProvider?: string;
    walletAddress?: string;
  };
}

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  profileImageUrl?: string;
  role?: 'user' | 'admin';
  omnicomName?: string;
  accountHolderName?: string;
  bankName?: string;
  accountNumber?: string;
  hasBankDetails?: boolean;
  walletProvider?: string;
  walletAddress?: string;
  hasWalletDetails?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  [key: string]: any;
}

export default function WithdrawalsPage() {
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<Withdrawal | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(10);
  
  const { data: withdrawals, isLoading } = useQuery<Withdrawal[]>({
    queryKey: ['withdrawals'],
    queryFn: async () => {
      const res = await fetch('/api/admin/withdrawals');
      if (!res.ok) throw new Error('Failed to fetch withdrawals');
      return res.json();
    },
  });

  // Filter withdrawals by user email
  const filteredWithdrawals = useMemo(() => {
    if (!withdrawals) return [];
    return withdrawals.filter(w =>
      w.user.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [withdrawals, search]);

  // Paginate withdrawals
  const visibleWithdrawals = filteredWithdrawals.slice(0, visibleCount);

  const acceptWithdrawalMutation = useMutation({
    mutationFn: async (withdrawalId: string) => {
      const res = await fetch(`/api/admin/withdrawals/${withdrawalId}/accept`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to accept withdrawal');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['withdrawals'] });
      toast.success('Withdrawal accepted successfully');
    },
    onError: () => toast.error('Failed to accept withdrawal'),
  });

  const rejectWithdrawalMutation = useMutation({
    mutationFn: async ({ withdrawalId, reason }: { withdrawalId: string; reason: string }) => {
      const res = await fetch(`/api/admin/withdrawals/${withdrawalId}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason }),
      });
      if (!res.ok) throw new Error('Failed to reject withdrawal');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['withdrawals'] });
      toast.success('Withdrawal rejected successfully');
    },
    onError: () => toast.error('Failed to reject withdrawal'),
  });

  // Query for user details when selectedUserId is set
  const { data: selectedUser, isLoading: isUserLoading } = useQuery<User | null>({
    queryKey: ["user-details", selectedUserId],
    queryFn: async () => {
      if (!selectedUserId) return null;
      const res = await fetch(`/api/admin/users/${selectedUserId}`);
      if (!res.ok) throw new Error("Failed to fetch user details");
      return res.json();
    },
    enabled: !!selectedUserId,
  });

  const columns = [
    { name: 'USER', uid: 'user' },
    { name: 'AMOUNT', uid: 'amount' },
    { name: 'TYPE', uid: 'type' },
    { name: 'PAYMENT METHOD', uid: 'paymentMethod' },
    { name: 'STATUS', uid: 'status' },
    { name: 'DATE', uid: 'date' },
    { name: 'ACTIONS', uid: 'actions' },
  ];

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard');
    } catch {
      toast.error('Failed to copy');
    }
  };

  const renderCell = (withdrawal: Withdrawal, columnKey: string) => {
    const isProcessing = processingId === withdrawal.id;
    switch (columnKey) {
      case 'user':
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-yellow-500">
              <img src={withdrawal.user.profileImageUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-medium text-white">{`${withdrawal.user.firstName || ''} ${withdrawal.user.lastName || ''}`}</p>
              <p className="text-sm text-yellow-500">{withdrawal.user.email}</p>
            </div>
          </div>
        );
      case 'amount':
        return <div className="text-white">${withdrawal.amount.toLocaleString()}</div>;
      case 'type':
        return <div className="text-white capitalize">{withdrawal.type}</div>;
      case 'paymentMethod': {
        const pm: Partial<Withdrawal['paymentMethod']> = withdrawal.paymentMethod || {};
        const { type, bankName, accountNumber, accountHolderName, walletProvider, walletAddress } = pm;
        if (!type) return <span className="text-gray-400">-</span>;
        if (type === 'bank') {
          return (
            <div className="flex flex-col gap-1 text-white">
              <span className="flex items-center gap-1">
                <span className="font-semibold">Bank:</span> {bankName || '-'}
                {bankName && (
                  <button onClick={() => handleCopy(bankName)} className="ml-1 p-1 hover:bg-yellow-500/20 rounded">
                    <ClipboardIcon className="w-4 h-4 text-yellow-500" />
                  </button>
                )}
              </span>
              <span className="flex items-center gap-1">
                <span className="font-semibold">Account:</span> {accountNumber || '-'}
                {accountNumber && (
                  <button onClick={() => handleCopy(accountNumber)} className="ml-1 p-1 hover:bg-yellow-500/20 rounded">
                    <ClipboardIcon className="w-4 h-4 text-yellow-500" />
                  </button>
                )}
              </span>
              <span className="flex items-center gap-1">
                <span className="font-semibold">Name:</span> {accountHolderName || '-'}
                {accountHolderName && (
                  <button onClick={() => handleCopy(accountHolderName)} className="ml-1 p-1 hover:bg-yellow-500/20 rounded">
                    <ClipboardIcon className="w-4 h-4 text-yellow-500" />
                  </button>
                )}
              </span>
            </div>
          );
        }
        if (type === 'wallet') {
          return (
            <div className="flex flex-col gap-1 text-white">
              <span className="flex items-center gap-1">
                <span className="font-semibold">Provider:</span> {walletProvider || '-'}
              </span>
              <span className="flex items-center gap-1">
                <span className="font-semibold">Address:</span> {walletAddress || '-'}
                {walletAddress && (
                  <button onClick={() => handleCopy(walletAddress)} className="ml-1 p-1 hover:bg-yellow-500/20 rounded">
                    <ClipboardIcon className="w-4 h-4 text-yellow-500" />
                  </button>
                )}
              </span>
            </div>
          );
        }
        return '-';
      }
      case 'status':
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs ${
              withdrawal.status === 'pending'
                ? 'bg-yellow-500 text-black'
                : withdrawal.status === 'completed'
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {withdrawal.status}
          </span>
        );
      case 'date':
        return <div className="text-white">{new Date(withdrawal.createdAt).toLocaleDateString()}</div>;
      case 'actions':
        return  (
          <div className="flex gap-2">
               <button
              onClick={() => {
                setSelectedWithdrawal(withdrawal);
                setSelectedUserId(withdrawal.userId);
              }}
              className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition-colors"
            >
              Details
            </button>
          {withdrawal.status === 'pending' && (
            <>
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to accept this withdrawal?')) {
                    acceptWithdrawalMutation.mutate(withdrawal.id);
                  }
                }}
                className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600 transition-colors disabled:opacity-50"
                disabled={isProcessing || withdrawal.status !== 'pending'}
              >
                {isProcessing && acceptWithdrawalMutation.isPending ? 'Accepting...' : 'Accept'}
              </button>
              <button
                onClick={() => {
                  const reason = window.prompt('Enter rejection reason:');
                  if (reason) {
                    rejectWithdrawalMutation.mutate({ withdrawalId: withdrawal.id, reason });
                  }
                }}
                className="px-4 py-2 bg-red-500 text-black rounded hover:bg-red-600 transition-colors disabled:opacity-50"
                disabled={isProcessing || withdrawal.status !== 'pending'}
              >
                {isProcessing && rejectWithdrawalMutation.isPending ? 'Rejecting...' : 'Reject'}
              </button>
            </>
          )}
       
        </div>
        ) 
      default:
        return null;
    }
  };
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-yellow-500 font-serif tracking-tight">Withdrawals</h1>
        <input
          type="text"
          placeholder="Search by user email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full md:w-80 px-4 py-2 rounded border border-yellow-500 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
        />
      </div>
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
            {visibleWithdrawals.map((withdrawal, index) => (
              <motion.tr
                key={withdrawal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-yellow-500/20"
              >
                {columns.map((column) => (
                  <td key={column.uid} className="px-4 py-3">
                    {renderCell(withdrawal, column.uid)}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
      {visibleCount < filteredWithdrawals.length && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setVisibleCount(c => c + 10)}
            className="px-6 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition-colors"
          >
            View More
          </button>
        </div>
      )}
      <AnimatePresence>
        {selectedUserId && selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 max-h-[90vh] overflow-y-auto bg-black/60 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-black p-6 rounded-xl border border-yellow-500 max-w-md w-full mx-4 shadow-2xl max-h-[80vh] overflow-y-auto flex flex-col"
            >
              <h2 className="text-xl font-bold text-yellow-500 mb-4 text-center">User Details</h2>
              <div className="mb-4 grid gap-2 text-white text-sm">
                <div className="col-span-2 flex items-center gap-3 mb-2 justify-center">
                  <img src={selectedUser.profileImageUrl} alt="" className="w-14 h-14 rounded-full border-2 border-yellow-500 object-cover shadow" />
                  <div>
                    <div className="font-bold text-yellow-500 text-lg">{selectedUser.firstName} {selectedUser.lastName}</div>
                    <div className="text-xs text-yellow-300">@{selectedUser.username}</div>
                  </div>
                </div>
                {/* Info rows */}
                {[
                  selectedUser.omnicomName && { label: 'Omnicom Name', value: selectedUser.omnicomName },
                ].filter(Boolean).map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2 py-1 border-b border-yellow-500/10 last:border-b-0">
                    <span className="font-semibold text-white w-32 truncate">{row.label}</span>
                    <span className="flex-1 text-right  text-white">{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="mb-4">
                {selectedUser.hasBankDetails && (
                  <div className="bg-gray-900 rounded p-3 mb-2 flex flex-col gap-2">
                    {[
                      { label: 'Bank Name', value: selectedUser.bankName },
                      { label: 'Account Number', value: selectedUser.accountNumber, copy: true },
                      selectedUser.accountHolderName && { label: 'Account Holder', value: selectedUser.accountHolderName },
                    ].filter(Boolean).map((row, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-2 py-1 border-b border-yellow-500/10 last:border-b-0">
                        <span className="font-semibold text-white w-32 truncate">{row.label}</span>
                        <span className="flex-1 text-right break-all text-white">{row.value}</span>
                        {row.copy && (
                          <button onClick={() => handleCopy(row.value)} title={`Copy ${row.label}`} className="ml-2 text-yellow-500 hover:text-yellow-300"><FaCopy /></button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {selectedUser.hasWalletDetails && (
                  <div className="bg-gray-900 rounded p-3 flex flex-col gap-2">
                    {[
                      { label: 'Wallet Address', value: selectedUser.walletAddress, copy: true },
                      selectedUser.walletProvider && { label: 'Provider', value: selectedUser.walletProvider },
                    ].filter(Boolean).map((row, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-2 py-1 border-b border-yellow-500/10 last:border-b-0">
                        <span className="font-semibold text-white w-32 truncate">{row.label}</span>
                        <span className="flex-1 text-right break-all text-white">{row.value}</span>
                        {row.copy && (
                          <button onClick={() => handleCopy(row.value)} title={`Copy ${row.label}`} className="ml-2 text-yellow-500 hover:text-yellow-300"><FaCopy /></button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={() => {
                    setSelectedUserId(null);
                    setSelectedWithdrawal(null);
                  }}
                  className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}



