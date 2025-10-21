'use client'
import React, { useState } from "react"
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { motion, AnimatePresence } from "framer-motion"
import { FaCopy } from 'react-icons/fa'

interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  username?: string
  profileImageUrl?: string
  role: 'user' | 'admin'
  omnicomName?: string
  accountHolderName?: string
  bankName?: string
  accountNumber?: string
  hasBankDetails: boolean
  walletProvider?: string
  walletAddress?: string
  hasWalletDetails: boolean
  createdAt: Date
  updatedAt: Date
  balance?: string
  [key: string]: any
}

const columns = [
  { name: 'USER', uid: 'user' },
  { name: 'EMAIL', uid: 'email' },
  { name: 'BALANCE', uid: 'balance' },
  { name: 'BANK DETAILS', uid: 'bankDetails' },
  { name: 'WALLET', uid: 'wallet' },
  { name: 'ROLE', uid: 'role' },
  { name: 'ACTIONS', uid: 'actions' },
]

export default function UsersPage() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [newBalance, setNewBalance] = useState<string>('')
  const [search, setSearch] = useState('')
  const queryClient = useQueryClient()

  const { data: users, isLoading } = useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await fetch('/api/admin/users')
      if (!res.ok) throw new Error('Failed to fetch users')
      return res.json()
    },
  })

  // Sort users by createdAt descending
  const sortedUsers = (users || []).slice().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  // Filter by search
  const filteredUsers = sortedUsers.filter(user =>
    user.email?.toLowerCase().includes(search.toLowerCase()) ||
    user.username?.toLowerCase().includes(search.toLowerCase())
  )

  const updateBalanceMutation = useMutation({
    mutationFn: async ({ userId, amount }: { userId: string; amount: number }) => {
      const res = await fetch(`/api/admin/users/${userId}/balance`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }),
      })
      if (!res.ok) throw new Error('Failed to update balance')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success('Balance updated successfully')
      setSelectedUser(null)
    },
    onError: () => toast.error('Failed to update balance'),
  })

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  const renderCell = (user: User, columnKey: string) => {
    switch (columnKey) {
      case 'user':
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-yellow-500">
              <img src={user.profileImageUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-medium text-white">{`${user.firstName || ''} ${user.lastName || ''}`}</p>
              <p className="text-sm text-yellow-500">{user.username}</p>
            </div>
          </div>
        )
      case 'email':
        return (
          <div className="flex flex-col">
            <p className="text-white">{user.email}</p>
            <p className="text-yellow-500 text-sm">{user.email}</p>
          </div>
        )
      case 'balance':
        return (
          <span className="text-white">${parseFloat(user.balance || '0').toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        )
      case 'bankDetails':
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${user.hasBankDetails ? 'bg-yellow-500 text-black' : 'bg-red-500 text-white'}`}>
            {user.hasBankDetails ? 'Set' : 'Not Set'}
          </span>
        )
      case 'wallet':
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${user.hasWalletDetails ? 'bg-yellow-500 text-black' : 'bg-red-500 text-white'}`}>
            {user.hasWalletDetails ? 'Set' : 'Not Set'}
          </span>
        )
      case 'role':
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${user.role === 'admin' ? 'bg-yellow-500 text-black' : 'bg-gray-500 text-white'}`}>
            {user.role}
          </span>
        )
      case "actions":
        return (
          <button 
            onClick={() => setSelectedUser(user)}
            className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition-colors"
          >
            Details
          </button>
        )
      default:
        return user[columnKey]
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 bg-black min-h-screen"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-yellow-500 font-serif tracking-tight">Users</h1>
        <input
          type="text"
          placeholder="Search by email or username..."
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
            {filteredUsers.map((user, index) => (
              <motion.tr 
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-yellow-500/20 hover:bg-yellow-500/10 transition-colors"
              >
                {columns.map((column) => (
                  <td key={column.uid} className="px-4 py-3">
                    {renderCell(user, column.uid)}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <AnimatePresence>
        {selectedUser && (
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
              <input
                type="number"
                placeholder="Update Balance"
                value={newBalance}
                onChange={(e) => setNewBalance(e.target.value)}
                className="w-full p-2 rounded bg-gray-900 border border-yellow-500 text-white mb-4"
              />
              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (newBalance) {
                      updateBalanceMutation.mutate({
                        userId: selectedUser.id,
                        amount: parseFloat(newBalance),
                      })
                    }
                  }}
                  className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600"
                >
                  Update Balance
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
