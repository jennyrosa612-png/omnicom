"use client"
import { Cards } from '@/components/component/cards'
import { Button } from '@nextui-org/react'
import Link from 'next/link'
import { useState } from 'react'
import { toast } from 'sonner'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useUser } from '@clerk/nextjs'
import { motion } from 'framer-motion'
import { useWalletCheck } from '@/hooks/useWalletCheck'
import { FaCopy } from 'react-icons/fa'

const WithdrawalPage = () => {
  const [amount, setAmount] = useState('')
  const [paymentType, setPaymentType] = useState<'wallet' | 'wallet'>('wallet')
  const { user } = useUser()
  const { wallet, loading } = useWalletCheck()
  const [copied, setCopied] = useState(false)
  
  const { data: balance } = useQuery({
    queryKey: ['balance'],
    queryFn: async () => {
      const res = await fetch('/api/balance')
      return res.json()
    }
  })

  const createTransaction = async (amount: number, type: string, status: string) => {
    try {
      const description = `${user?.firstName || user?.username} withdrew through ${type}`;
      
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description,
          amount,
          type: 'withdrawal',
          status,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create transaction');
      }

      toast.success('Transaction recorded successfully');
    } catch (error) {
      toast.error('Failed to record transaction');
      console.error('Transaction error:', error);
    }
  };

  const withdrawMutation = useMutation({
    mutationFn: async (data: { amount: number, type: string }) => {
      const res = await fetch('/api/withdrawals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error)
      }
      return res.json()
    },
    onSuccess: async (_, variables) => {
      await createTransaction(variables.amount, variables.type, 'completed');
      toast.success('Withdrawal request submitted successfully')
      setAmount('')
    },
    onError: async (error: Error, variables) => {
      await createTransaction(variables.amount, variables.type, 'failed');
      toast.error(error.message)
    }
  })

  const handleWithdraw = () => {
    if (!amount || parseFloat(amount) < 100) {
      toast.error('Minimum withdrawal amount is $100')
      return
    }

    if (balance && parseFloat(amount) > parseFloat(balance.amount)) {
      toast.error('Insufficient funds')
      return
    }

    withdrawMutation.mutate({
      amount: parseFloat(amount),
      type: paymentType
    })
  }

  return (
    <div>
      <div className="">
        <h1 className='text-center font-bold text-xl p-3 font-serif'>Withdraw Funds</h1>
        <div className="my-3 mb-5">
          <Cards />
        </div>

        {/* Wallet Address Section */}
        <div className="mx-4 md:mx-16 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-900 border border-yellow-500 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg"
          >
            {loading ? (
              <span className="text-yellow-500 animate-pulse">Loading wallet address...</span>
            ) : wallet ? (
              <>
                <div className="flex-1">
                  <div className="text-yellow-500 font-semibold text-sm mb-1">Your Wallet Address</div>
                  <div className="flex items-center gap-2 break-all text-white text-lg font-mono">
                    <span>{wallet.walletAddress}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(wallet.walletAddress)
                        setCopied(true)
                        toast.success('Wallet address copied!')
                        setTimeout(() => setCopied(false), 1500)
                      }}
                      className="text-yellow-500 hover:text-yellow-300"
                      title="Copy Wallet Address"
                    >
                      <FaCopy />
                    </button>
                    {copied && <span className="text-green-400 text-xs ml-2 animate-bounce">Copied!</span>}
                  </div>
                  {wallet.walletProvider && (
                    <div className="text-xs text-yellow-300 mt-1">Provider: {wallet.walletProvider}</div>
                  )}
                  {wallet.omnicomName && (
                    <div className="text-xs text-yellow-300 mt-1">Omnicom Name: {wallet.omnicomName}</div>
                  )}
                </div>
                <div className="flex flex-col gap-2 mt-4 md:mt-0">
                  <button
                    onClick={() => window.location.href = '/account/setwallet'}
                    className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition-colors font-semibold shadow"
                  >
                    Change Address
                  </button>
                  <button
                    onClick={() => window.open('https://wa.me/14695659521', '_blank')}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors font-semibold shadow"
                  >
                    Request Review
                  </button>
                </div>
              </>
            ) : null}
          </motion.div>
        </div>
        
        <div className="m-4 text-black px-4 md:px-16">
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Select Payment Method</label>
            <div className="flex gap-4">
             
              <div className="flex items-center">
                <input
                  type="radio"
                  id="wallet"
                  name="paymentType"
                  value="wallet"
                  checked={paymentType === 'wallet'}
                  onChange={() => setPaymentType('wallet')}
                  className="w-4 h-4 text-yellow-500"
                />
                <label htmlFor="wallet" className="ml-2 text-gray-700">
                  Wallet Transfer
                </label>
              </div>
            </div>
          </div>

          <div className="flex mb-4 w-full bg-white rounded-lg p-2 my-4">
            <label className="w-full flex pl-6 self-center text-black font-semibold">
              <span className="pl-2 self-center text-base md:text-3xl">
                Enter Amount
              </span>
            </label>
            <div className="inline-block relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex text-base md:text-3xl items-center px-2 text-white">
                $
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="inline-block bg-gray-900 text-white text-base md:text-3xl font-bold w-24 md:w-30 h-full appearance-none pl-5 md:pl-7 py-1 pr-2 rounded-lg shadow leading-tight outline-none focus:outline-none focus:shadow-outline"
              />
            </div>
          </div>

          <div className="text-black">
            <h1>Withdrawal Information:</h1>
            <ul className='text-xs'>
            <li>1. Make sure you have completed your payment form</li>
              <li>2. Make sure you have enough funds</li>
              <li>3. Withdrawal can take place at any time our service is 24/7</li>
              <li>4. Minimum amount for your level is 100</li>
              <li>5. There is no withdrawal fee</li>
              <li>6. Payment will be sent to your {paymentType}</li>
            </ul>
          </div>
        </div>

  

        <div className="mx-4 my-6 px-4 md:px-16">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleWithdraw}
            disabled={withdrawMutation.isPending}
            className='bg-yellow-500 text-white w-full py-2 px-4 rounded disabled:opacity-50'
          >
            {withdrawMutation.isPending ? 'Processing...' : 'Withdraw'}
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default WithdrawalPage
