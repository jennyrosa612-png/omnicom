// components/InvestmentModal.tsx
'use client'
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCreateInvestment } from '@/hooks/useInvestment';

export function InvestmentModal({ plan, isOpen, onClose }) {
  const [amount, setAmount] = useState('');
  const createInvestment = useCreateInvestment();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createInvestment.mutate({
      planId: plan.id,
      amount: parseFloat(amount)
    });
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="bg-white rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-xl font-bold mb-4">Invest in {plan.title}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Amount (${plan.minimum} - ${plan.maximum})
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              min={plan.minimum}
              max={plan.maximum}
              required
            />
          </div>
          <div className="space-y-2">
            <button
              type="submit"
              disabled={createInvestment.isPending}
              className="w-full bg-yellow-500 text-white py-2 rounded-md"
            >
              {createInvestment.isPending ? 'Processing...' : 'Confirm Investment'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-gray-200 text-gray-800 py-2 rounded-md"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
