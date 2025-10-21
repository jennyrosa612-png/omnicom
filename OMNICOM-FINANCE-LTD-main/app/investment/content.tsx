"use client"
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { toast } from 'sonner'
import { useActiveInvestment, useCreateInvestment, useInvestment } from '@/hooks/useInvestment'
import Loader from '../loading'
import { useInvestmentPayout } from '@/hooks/useInvestmentPayout'

interface PlanProps {
  title: string
  minimum: string
  maximum: string
  roi: string
  totalProfit: string
  duration: string
  buttonText: string
  planId: string
  onActivate?: () => void
}

interface InvestmentModalProps {
  isOpen: boolean
  onClose: () => void
  plan: PlanProps
  onSubmit: (amount: number) => void
}

function ActiveInvestment({ investment }) {
  const [timeLeft, setTimeLeft] = useState('')
  const [canClaim, setCanClaim] = useState(false)
  const [claimLoading, setClaimLoading] = useState(false)
  const [payoutLoading, setPayoutLoading] = useState(false)
  const [daysClaimed, setDaysClaimed] = useState(0)
  const [totalDays, setTotalDays] = useState(0)
  const { claimDailyProfitMutation } = useInvestment()
  const { payoutInvestment } = useInvestmentPayout()

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      const end = new Date(investment.endDate)
      const lastClaim = investment.lastProfitPaidAt ? new Date(investment.lastProfitPaidAt) : null
      const diffEnd = end.getTime() - now.getTime()

      // Calculate claimed days to determine if investment should remain active
      const plan = investment.plan || {}
      const totalProfitPercentage = parseFloat(plan.totalProfitPercentage || plan.totalProfit || '0')
      const durationInDays = plan.durationInDays || parseInt(plan.duration?.replace(/\D/g, ''), 10) || 1
      const investmentAmount = parseFloat(investment.amount)
      const totalProfit = (investmentAmount * totalProfitPercentage) / 100
      const dailyProfit = totalProfit / durationInDays
      const profitPaid = parseFloat(investment.profitPaid || '0')
      const claimedDays = Math.floor(profitPaid / dailyProfit)
      
      // Investment is only truly completed when all required days are claimed
      const allDaysClaimed = claimedDays >= durationInDays
      
      if (diffEnd <= 0) {
        if (allDaysClaimed) {
          clearInterval(timer)
          setTimeLeft('Completed - All Claims Done')
        } else {
          setTimeLeft(`Time Expired - ${durationInDays - claimedDays} Claims Remaining`)
        }
      } else {
        const days = Math.floor(diffEnd / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diffEnd % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((diffEnd % (1000 * 60 * 60)) / (1000 * 60))
        setTimeLeft(`${days}d ${hours}h ${minutes}m`)
      }

      // Allow immediate claim if no previous claim has been made
      if (!lastClaim) {
        setCanClaim(true)
      } else {
        const diffLastClaim = now.getTime() - lastClaim.getTime()
        setCanClaim(diffLastClaim >= 24 * 60 * 60 * 1000)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [investment.endDate, investment.lastProfitPaidAt, investment.startDate, investment.profitPaid])

  // Calculate profit distribution
  const plan = investment.plan || {}
  const totalProfitPercentage = parseFloat(plan.totalProfitPercentage || plan.totalProfit || '0')
  const durationInDays = plan.durationInDays || parseInt(plan.duration?.replace(/\D/g, ''), 10) || 1
  const investmentAmount = parseFloat(investment.amount)
  
  // Calculate total profit based on percentage
  const totalProfit = (investmentAmount * totalProfitPercentage) / 100
  
  // Calculate daily profit (distributed across duration)
  const dailyProfit = totalProfit / durationInDays
  
  // Calculate how many days have been claimed
  const profitPaid = parseFloat(investment.profitPaid || '0')
  const claimedDays = Math.floor(profitPaid / dailyProfit)
  
  // Check if this is the final claim
  const isFinalClaim = claimedDays >= durationInDays - 1
  const finalClaimAmount = isFinalClaim ? 
    (totalProfit - profitPaid) + investmentAmount : // Return remaining profit + original investment
    dailyProfit

  const handleClaimDailyProfit = () => {
    if (canClaim && !claimLoading) {
      setClaimLoading(true)
      
      const claimData = {
        investmentId: investment.id, 
        claimAmount: finalClaimAmount.toFixed(2),
        isFinalClaim
      }

      fetch('/api/investment', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(claimData)
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            if (isFinalClaim) {
              toast.success(`Final claim successful! Received $${finalClaimAmount.toFixed(2)} (profit + original investment)`)
            } else {
              toast.success(`Daily profit claimed! Received $${dailyProfit.toFixed(2)}`)
            }
          } else {
            toast.error(data.error || 'Failed to claim profit')
          }
        })
        .catch(() => toast.error('Failed to claim profit'))
        .finally(() => setClaimLoading(false))
    }
  }

  // Manual payout button if investment is completed
  const handleManualPayout = async () => {
    if (!payoutLoading) {
      setPayoutLoading(true)
      await payoutInvestment(investment.id)
      setPayoutLoading(false)
    }
  }

  return (
    <Card className="p-6 space-y-4 bg-black border-2 border-yellow-500 text-white">
      <h2 className="text-xl font-bold">{investment?.plan?.name}</h2>
      <p>Amount: ${investment.amount}</p>
      <p>Status: {investment.status}</p>
      <p>Total Profit: ${totalProfit.toFixed(2)} ({totalProfitPercentage}%)</p>
      <p>Daily Profit: ${dailyProfit.toFixed(2)}</p>
      <p>Profit Paid: ${investment.profitPaid}</p>
      <p>Days Claimed: {claimedDays}/{durationInDays}</p>
      <p>Time Left: {timeLeft}</p>
      
      {isFinalClaim && (
        <div className="bg-yellow-600 p-3 rounded-md">
          <p className="font-bold">Final Claim Available!</p>
          <p>You will receive: ${finalClaimAmount.toFixed(2)}</p>
          <p className="text-sm">(Remaining profit + original investment)</p>
        </div>
      )}
      
      {timeLeft.includes('Time Expired') && !isFinalClaim && (
        <div className="bg-orange-600 p-3 rounded-md">
          <p className="font-bold">Time Period Ended - Claims Still Available!</p>
          <p>You can still claim your remaining daily profits</p>
          <p className="text-sm">Investment will only complete after all {durationInDays} claims are made</p>
        </div>
      )}
      
      <button
        onClick={handleClaimDailyProfit}
        disabled={!canClaim || claimLoading}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50"
      >
        {claimLoading ? 'Claiming...' : 
         isFinalClaim ? 'Claim Final Payment' : 'Claim Daily Profit'}
      </button>
      
      {/* Manual payout button only shows when all claims are completed */}
      {timeLeft.includes('All Claims Done') && investment.status === 'active' && (
        <button
          onClick={handleManualPayout}
          disabled={payoutLoading}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-2 px-4 rounded-md mt-2 disabled:opacity-50"
        >
          {payoutLoading ? 'Paying out...' : 'Payout Investment'}
        </button>
      )}
    </Card>
  )
}

function InvestmentModal({ isOpen, onClose, plan, onSubmit }: InvestmentModalProps) {
  const [amount, setAmount] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const numAmount = parseFloat(amount)
    const minAmount = parseFloat(plan.minimum.replace('$', ''))
    const maxAmount = plan.maximum === '$Unlimited' ? Infinity : parseFloat(plan.maximum.replace('$', ''))

    if (numAmount < minAmount || numAmount > maxAmount) {
      toast.error(`Amount must be between ${plan.minimum} and ${plan.maximum}`)
      return
    }

    onSubmit(numAmount)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.95 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
          >
            <h2 className="text-xl font-bold mb-4">{plan.title}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Investment Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                  placeholder="Enter amount"
                  required
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-yellow-500 text-white py-2 rounded-md"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-md"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function InvestmentPlan(props: PlanProps) {
  const [showModal, setShowModal] = useState(false)
  const { investMutation, balance, isLoading } = useInvestment();

  const handleActivate = (amount: number) => {
    const userBalance = parseFloat(balance?.balance || '0')
    
    if (userBalance < amount) {
      toast.error('Insufficient balance')
      return
    }

    investMutation.mutate({
      planId: props.planId,
      amount
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="p-6 space-y-8 hover:shadow-2xl transition-shadow">
        <motion.div
          className="bg-yellow-700 text-white align-middle flex justify-center -mt-10 font-semibold py-2 px-4 rounded-md"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {props.title}
        </motion.div>

        <div className="space-y-3">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-gray-600">Minimum: {props.minimum}</p>
          </motion.div>
          
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-gray-600">Maximum: {props.maximum}</p>
          </motion.div>
          
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-gray-600">ROI: {props.roi}</p>
          </motion.div>
          
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-gray-600">Total Profit: {props.totalProfit}</p>
          </motion.div>
          
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-gray-600">Duration: {props.duration}</p>
          </motion.div>
        </div>

        <motion.button
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowModal(true)}
          disabled={investMutation.isPending}
        >
          {investMutation.isPending ? 'Processing...' : props.buttonText}
        </motion.button>
      </Card>

      <InvestmentModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        plan={props}
        onSubmit={handleActivate}
      />
    </motion.div>
  )
}

export default function InvestmentPlans() {
  const { data: activeInvestment, isLoading: isLoadingActiveInvestment } = useActiveInvestment()
  const { claimDailyProfitMutation } = useInvestment()
  const [lastClaimTime, setLastClaimTime] = useState(null);
  useInvestmentPayout() // Start polling for completed investments

  const handleClaimDailyProfit = () => {
    const now = new Date();
    if (lastClaimTime && now.getTime() - lastClaimTime.getTime() < 24 * 60 * 60 * 1000) {
      toast.error('You can only claim profit once every 24 hours');
      return;
    }
  
    if (activeInvestment) {
      claimDailyProfitMutation.mutate(activeInvestment.id, {
        onSuccess: () => {
          setLastClaimTime(now);
        }
      });
    }
  };
  

  if (isLoadingActiveInvestment) {
    return <div><Loader /></div>
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
   
        {activeInvestment ? (
          <div className="space-y-6">
                 <motion.h1
          className="md:text-xl text-sm font-bold text-center text-gray-900 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          YOU HAVE A CURRENT ACTIVE INVESTMENT.
        </motion.h1>
            <ActiveInvestment investment={activeInvestment} />
     </div>
        ) : (
          <div className="flex items-center justify-center flex-col gap-4">
                <motion.h1
          className="md:text-xl text-sm font-bold text-center text-gray-900 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          OMNICOM FINANCE INVESTMENT PLANS
        </motion.h1>
        <div className="grid gap-10 md:grid-cols-2">

<InvestmentPlan
  title="PROFIT-GUARD"
  minimum="$100"
  maximum="$5000"
  roi="3%"
  totalProfit="9%"
  duration="3 Days"
  buttonText="Activate PROFIT-GUARD"
  planId="1"
/>

<InvestmentPlan
  title="WEALTH-GUARD"
  minimum="$3000"
  maximum="$Unlimited"
  roi="5%"
  totalProfit="35%"
  duration="7 Days"
  buttonText="Activate WEALTH-GUARD"
  planId="2"
/>
</div>
          </div>
        
        )}
      </div>
    </div>
  )
}
