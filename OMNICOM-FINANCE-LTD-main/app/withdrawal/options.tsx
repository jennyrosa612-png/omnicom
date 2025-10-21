"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CardTitle, CardHeader, CardContent, Card } from "@/components/ui/card"



const Options: React.FC = () => {
  const [showBankForm, setShowBankForm] = useState(false);
  const [showWalletForm, setShowWalletForm] = useState(false);
  const [walletAddress] = useState("0xYourCompanyWalletAddress");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(walletAddress);
    alert('Wallet address copied to clipboard!');
  };

  return (
      <div className=" rounded-t-2xl shadow-lg my-4 w-full">
        <div className="w-full max-w-md mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-black text-center">Select Payment Method </h1>
        <p className="text-gray-500 text-sm text-center dark:text-gray-400">Choose where you'd like to withdraw your funds and fill in the required details .</p>
      </div>
      <div className="grid gap-2">
        <Card className="flex flex-col bg-yellow-500 bg-opacity-40 align-middle items-center justify-center text-center">
          <CardHeader>
            <CardTitle>Withdraw to Wallet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
          <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-yellow-600 w-full text-white py-2 px-4 rounded"
                        type="button"
          title="Withdraw to Wallet"
                        onClick={() => setShowWalletForm(true)}

                      >
                      Withdraw to Wallet
                      </motion.button>
          </CardContent>
        </Card>
        <Card className="flex flex-col bg-yellow-500 bg-opacity-40 align-middle items-center justify-center text-center">
          <CardHeader>
            <CardTitle>Withdraw to Bank</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
          
        <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-yellow-400 w-full text-white py-2 px-4 rounded"
                        onClick={() => setShowBankForm(true)}
                        type="button"
                        title="Withdraw to Bank"

                      >
                        Withdraw to Bank
                      </motion.button>
          </CardContent>
        </Card>
      </div>
      <div className="text-black">
  <h1>Withdrawal Informations:</h1>
  <ul className='text-xs'>
    <li>
      1. Make sure you have enough funds
    </li>
     <li>
      2. Make sure the bank or wallet details you provide are correct to avoid delays or sending to the wrong account
    </li>
    <li>
      3. Withdrawal can take place at any time our service is 24/7
    </li>
    <li>
      4. Minimum amount for your level is 1000
    </li>
    <li>
      5. There is no withdrawal fee
    </li>
    <li>
      6. Payment will will sent to your bank
    </li>
  </ul>
</div>
    </div>

      {showWalletForm && (
        <div className="fixed inset-0 bg-balck bg-opacity-50 flex items-center justify-center">
          <div className="bg-yellow-200 rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-black">Withdraw to Wallet</h2>
            <form>
              <div className="mb-4">
                <label htmlFor="walletAddress" className="block text-gray-700">Wallet Address</label>
                <input 
                  id="walletAddress"
                  type="text"
                  className="w-full border border-gray-300 p-2 rounded"
                  placeholder="Enter wallet address"
                  title="Wallet Address"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="amount" className="block text-gray-700">Amount</label>
                <input 
                  id="amount"
                  type="text"
                  className="w-full border border-gray-300 p-2 rounded"
                  placeholder="Enter amount"
                  title="Amount"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-500 w-full text-white py-2 px-4 rounded"
                type="submit"
                title="Submit Withdrawal to Wallet"
              >
               Confirm & Submit
              </motion.button>
            </form>
          </div>
        </div>
      )}
      
      {showBankForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-yellow-200 rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-black">Withdraw to Bank</h2>
            <form>
              <div className="mb-4">
                <label htmlFor="bankName" className="block text-gray-700">Bank Name</label>
                <input 
                  id="bankName"
                  type="text"
                  className="w-full border border-gray-300 p-2 rounded"
                  placeholder="Enter bank name"
                  title="Bank Name"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="accountNumber" className="block text-gray-700">Account Number</label>
                <input 
                  id="accountNumber"
                  type="text"
                  className="w-full border border-gray-300 p-2 rounded"
                  placeholder="Enter account number"
                  title="Account Number"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="accountHolderName" className="block text-gray-700">Account Holder Name</label>
                <input 
                  id="accountHolderName"
                  type="text"
                  className="w-full border border-gray-300 p-2 rounded"
                  placeholder="Enter account holder name"
                  title="Account Holder Name"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="bankAmount" className="block text-gray-700">Amount</label>
                <input 
                  id="bankAmount"
                  type="number"
                  className="w-full border border-gray-300 p-2 rounded"
                  placeholder="Enter amount"
                  title="Amount"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-600 w-full text-white py-2 px-4 rounded"
                type="submit"
                title="Submit Withdrawal to Bank"
              >
                Confirm & Submit
              </motion.button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Options;
