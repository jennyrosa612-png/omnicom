"use client"
import React, { useState } from 'react'
import Options from '../options'
import { Cards } from '@/components/component/cards'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const OutSetPage = () => {
  const [showKYCPopup, setShowKYCPopup] = useState(true)
  const router = useRouter()

  return (
    <div>
      <div className="">
        <h1 className='text-center font-bold text-xl p-3 font-serif'>Choose Withdraw Option</h1>
        <div className="my-3 mb-5">
          <Cards />
        </div>
        <div className="div">
          <Options />
        </div>
      </div>

      {showKYCPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
         
         
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-lg border-2 border-black shadow-lg p-6 w-full max-w-md"
          >
            <h2 className="text-xl font-bold mb-4 text-black text-center">
              KYC Verification Required
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              To use the withdrawal feature, you need to complete KYC verification first.
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowKYCPopup(false)
                  router.push('/')
                }}
                className="flex-1 py-2 px-4 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              >
                Not Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push('/account/kyc')}
                className="flex-1 py-2 px-4 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Start KYC
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default OutSetPage
