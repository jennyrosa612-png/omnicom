"use client"
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCopy } from 'react-icons/fa';
import Image from 'next/image';
import { useCreateDeposit } from '@/hooks/useDeposits';
import { toast } from 'sonner';
import { useUploadThing } from '@/utils/useUploadthing';
import { useUser } from "@clerk/nextjs";


const DepositPage: React.FC = () => {
  const { user } = useUser();
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [showDepositForm, setShowDepositForm] = useState(false);
  const [walletAddress] = useState("TVcSorCjiZgEsDEjZhbJDpdAD74QCEmnsD");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    senderWalletAddress: '',
    senderAccountName: '',
    senderAccountNumber: '',
  });

  const { startUpload } = useUploadThing("imageUploader");
  const createDeposit = useCreateDeposit();
  const [showOtherAddresses, setShowOtherAddresses] = useState(false);
  const otherAddresses = {
    ETH: "0xdF4C36909CEcF19C671280dCf9C6fE829af7E38f",
    BTC: "bc1q4kgnw40c2lc4g9095cj853y8hxt84qq859crwe"
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const createTransaction = async (amount: number, type: string, status: string) => {
    try {
      const description = `${user?.firstName || user?.username} deposited through ${type}`;
      
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description,
          amount,
          type: 'deposit',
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
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return; // Prevent multiple submissions
    
    setIsSubmitting(true);
    
    try {
      if (!selectedFile) {
        toast.error('Please upload proof of payment');
        setIsSubmitting(false);
        return;
      }

      toast.warning('Uploading proof of payment...');
      const uploadResult = await startUpload([selectedFile]);
      
      if (!uploadResult?.[0]?.url) {
        toast.error('Failed to upload image');
        throw new Error('Failed to upload image');
      }
      
      toast.success('Proof of payment uploaded successfully');
      toast.warning('Submitting deposit...');

      const depositType = showBankDetails ? 'bank' : 'wallet';
      
      const depositResult = await createDeposit.mutateAsync({
        amount: parseFloat(formData.amount),
        type: depositType,
        senderWalletAddress: formData.senderWalletAddress,
        senderAccountName: formData.senderAccountName,
        senderAccountNumber: formData.senderAccountNumber,
        proofImageUrl: uploadResult[0].url,
      });

      await createTransaction(
        parseFloat(formData.amount),
        depositType,
        'completed'
      );

      toast.success('Deposit submitted successfully');
      setShowDepositForm(false);
      setFormData({
        amount: '',
        senderWalletAddress: '',
        senderAccountName: '',
        senderAccountNumber: '',
      });
      setSelectedFile(null);
    } catch (error) {
      toast.error('Failed to submit deposit');
      await createTransaction(
        parseFloat(formData.amount),
        showBankDetails ? 'bank' : 'wallet',
        'failed'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyAddress = (address: string, type: string) => {
    navigator.clipboard.writeText(address);
    toast.success(`${type} address copied to clipboard!`);
  };
  const copyToClipboard = () => {
    navigator.clipboard.writeText(walletAddress);
    alert('Wallet address copied to clipboard!');
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="bg-yellow-500 bg-opacity-70 rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="flex items-center mb-4">
          <img src="/images/omnicom.png" alt="Company Icon" className="mr-2 h-8 w-8 rounded-full" />
          <h1 className="text-2xl font-bold text-black text-center">Quick Deposit </h1>
        </div>
        <div className="mb-4">
          <Image src="/images/depositqrc.png" alt="Wallet QR Code" width={200} height={200} className="mx-auto" />
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-black text-[10px]">TVcSorCjiZgEsDEjZhbJDpdAD74QCEmnsD</span>
          <button   title="Amount"  onClick={copyToClipboard} className="text-yellow-700">
            <FaCopy />
          </button>
        </div>
        <div className="text-sm text-black mb-4">
          <p>Transaction Note: Please include your wallet address and your amount in the transaction form.</p>
          <p className="font-bold">Other Addresses: You can deposit using ETH or BTC, by choosing from the Other Addresses button below.</p>
          <p className="font-bold">Warning: Ensure you are sending to the correct company's wallet address.</p>
          <p className="font-bold text-red-500">Disclaimer: Ensure you are sending USDT (TRC20), BTC or ETH provided by the company and save all your transaction receipt.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-yellow-500 w-full text-white py-2 px-4 text-center align-middle items-center rounded mb-4"
          onClick={() => setShowDepositForm(true)} 
        >
          Complete Deposit
        </motion.button>
      </div>

      {showDepositForm && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
        <div className="bg-yellow-100 rounded-lg shadow-lg p-6 w-full max-w-md">
          <div className="flex justify-between">
          <h2 className="text-xl font-bold mb-4 text-center text-black">
            {showBankDetails ? 'Bank Deposit Details' : 'Wallet Deposit Details'}
          </h2>
          <button 
          onClick={() => setShowDepositForm(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
          </div>
       
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700">Amount</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                placeholder="Enter amount"
                className="w-full border text-black border-gray-300 p-2 rounded"
                required
              />
            </div>
            
            {showBankDetails ? (
              <>
                <div className="mb-4">
                  <label className="block text-gray-700">Account Name</label>
                  <input
                    type="text"
                    value={formData.senderAccountName}
                    onChange={(e) => setFormData(prev => ({ ...prev, senderAccountName: e.target.value }))}
                    className="w-full border text-black border-gray-300 p-2 rounded"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700">Account Number</label>
                  <input
                    type="text"
                    value={formData.senderAccountNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, senderAccountNumber: e.target.value }))}
                    className="w-full border text-black border-gray-300 p-2 rounded"
                    required
                  />
                </div>
              </>
            ) : (
              <div className="mb-4">
                <label className="block  text-gray-700">Sender's Wallet Address</label>
                <input
                  type="text"
                  value={formData.senderWalletAddress}
                  onChange={(e) => setFormData(prev => ({ ...prev, senderWalletAddress: e.target.value }))}
                  className="w-full border text-black border-gray-300 p-2 rounded"
                  required
                />
              </div>
            )}
            
            <div className="mb-4">
              <label className="block text-gray-700">Proof of Payment</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full border text-black border-gray-300 p-2 rounded"
                required
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-yellow-500 w-full text-white py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              type="submit"
              disabled={isSubmitting || createDeposit.isPending}
            >
              {isSubmitting || createDeposit.isPending ? 'Processing...' : 'Submit Deposit'}
            </motion.button>
            <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-green-500 w-full text-white py-2 px-4 rounded mt-2"
  type="button"
  onClick={() => setShowOtherAddresses(!showOtherAddresses)}
>
  {showOtherAddresses ? 'Hide Company Addresses' : 'View Company Addresses'}
</motion.button>

{showOtherAddresses && (
  <div className="mt-4 space-y-3">
    {Object.entries(otherAddresses).map(([type, address]) => (
      <motion.div
        key={type}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-yellow-50 p-3 rounded-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-gray-700">{type}</span>
            <p className="text-gray-600 text-sm break-all">{address}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => copyAddress(address, type)}
            className="text-green-600 hover:text-green-700"
          >
            <FaCopy />
          </motion.button>
        </div>
      </motion.div>
    ))}
  </div>
)}
          </form>
        </div>
      </div>
    )}
     </div>
  );
};

export default DepositPage;