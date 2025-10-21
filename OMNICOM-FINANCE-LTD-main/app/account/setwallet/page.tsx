"use client"
import React, { useState } from 'react';
import { Button, Image } from "@nextui-org/react";
import { Checkbox } from "@nextui-org/react";
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useUser } from "@clerk/nextjs";


interface AnimatedInputProps {
  label: string;
  placeholder: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

const AnimatedInput = ({ label, placeholder, type, value, onChange, required = false }: AnimatedInputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      className="relative w-full mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.label
        className="absolute left-0 text-sm text-yellow-500"
        animate={{
          y: isFocused || value ? -20 : 0,
          scale: isFocused || value ? 0.85 : 1,
          color: isFocused ? "rgb(234 179 8)" : "rgb(234 179 8 / 0.7)"
        }}
      >
        {label} {required && <span className="text-yellow-500">*</span>}
      </motion.label>

      <motion.input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full pb-2 bg-transparent text-black border-b-2 border-yellow-500/50 outline-none focus:border-yellow-500 transition-colors"
        placeholder={isFocused ? placeholder : ""}
        whileFocus={{ scale: 1.01 }}
      />

      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-yellow-500"
        initial={{ width: "0%" }}
        animate={{ 
          width: isFocused ? "100%" : "0%",
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};


const SetWallet = () => {
    const { user } = useUser();
    const [isSelected, setIsSelected] = React.useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
      levelUpName: "",
      walletProvider: "",
      walletAddress: "",
      confirmWalletAddress: ""
    });
  
    const handleSubmit = async () => {
      if (!isSelected) {
        toast.error("Please accept the terms and conditions");
        return;
      }
  
      if (!formData.levelUpName || !formData.walletProvider || !formData.walletAddress) {
        toast.error("Please fill in all required fields");
        return;
      }
  
      if (formData.walletAddress !== formData.confirmWalletAddress) {
        toast.error("Wallet addresses do not match");
        return;
      }
  
      setIsSubmitting(true);
  
      try {
        const response = await fetch('/api/wallet', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            omnicomName: formData.levelUpName,
            walletProvider: formData.walletProvider,
            walletAddress: formData.walletAddress,
          }),
        });
  
        const data = await response.json();
  
        if (!response.ok) {
          throw new Error(data.error || 'Something went wrong');
        }
  
        toast.success('Wallet details saved successfully!');
      } catch (error) {
        toast.error(error.message || 'Failed to save wallet details');
      } finally {
        setIsSubmitting(false);
      }
    };
  return (
    <div className=' flex flex-col align-middle w-[100vw] overflow-x-hidden justify-center items-center'>
        <div className="flex flex-row p-3 align-middle">
    
<p className="text-white text-xl text-center font-bold font-serif">
Set Wallet Details
</p>
        </div>
        <div className="align-middle mt-8 items-center text-center flex justify-center w-full">
          <img
 
 src="/images/govuk.png"
 alt="bank Cover"
 className=" w-full h-36 md:h-40 align-middle items-center text-center flex justify-center rounded-md "
/>
          </div>
<div className="m-4 text-black text-xs font-mono text-left mx-8">
<span className="text-yellow-600">⚠⚠⚠ Note This:  {' '}</span>
    <p>Level Up will process the payment based on the information you provide. It is crucial that all details are filled out correctly and make sure the informations are the same with the your official Wallet details to avoid any issues with the transaction. </p>
<br />
<span className="text-red-600 mt-1">⚠⚠⚠ Warning: {' '}</span>
<p>
Ensure the accuracy of the Wallet details you submit. Incorrect information may lead to payment delays or errors. We are not responsible for any issues arising from the submission of incorrect or incomplete Wallet details.
</p>


   
</div>
<div>
    <p className="text-center m-3 text-black text-md font-serif ">Fill your Wallet details</p>
    <div className="w-full flex flex-col gap-4 my-4 mx-6">
        <div className="flex w-full flex-col mb-6 md:mb-0 gap-4">
                  <motion.div 
                className="w-full max-w-md mx-auto space-y-8 p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  className="space-y-6"
                  initial={{ y: 20 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <AnimatedInput
                    label="OMNICOM FINANCE LTD Name"
                    placeholder="Your OMNICOM FINANCE LTD name"
                    type="text"
                    value={formData.levelUpName}
                    onChange={(value) => setFormData(prev => ({ ...prev, levelUpName: value }))}
                    required
                  />
          
                  <AnimatedInput
                    label="Wallet Provider"
                    placeholder="Example: MetaMask"
                    type="text"
                    value={formData.walletProvider}
                    onChange={(value) => setFormData(prev => ({ ...prev, walletProvider: value }))}
                    required
                  />
          
                  <AnimatedInput
                    label="Wallet Adress"
                    placeholder="Enter your wallet address"
                    type="text"
                    value={formData.walletAddress}
                    onChange={(value) => setFormData(prev => ({ ...prev, walletAddress: value }))}
                    required
                  />
          
                  <AnimatedInput
                    label="Wallet Address"
                    placeholder="Repeat it your wallet address"
                   type="text"
                    value={formData.confirmWalletAddress}
                    onChange={(value) => setFormData(prev => ({ ...prev, confirmWalletAddress: value }))}
                    required
                  />
                </motion.div>
              </motion.div>
          <div className="flex flex-col text-xs text-black items-left align-middle w-full">
      <Checkbox isSelected={isSelected} onValueChange={setIsSelected} className='text-black text-left'>
    <p className="text-xs text-black flex-wrap align-middle items-start justify-items-stretch mr-4"> Terms: Users must fill accurately to safeguard their wallets; Feeling wallet retains data ownership, operates under no warranties, and allows for anonymized data sharing per the Privacy Policy.</p>   
      </Checkbox>
      <p className="text-default-500">
        Do you agree: {isSelected ? "Yes" : "No"}
      </p>
    </div>
        </div>
    </div> 
</div>
<div className=' px-4'>
<motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`bg-yellow-500 w-full text-white py-2 px-4 rounded ${
        isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      type="button"
      title="Withdraw to Wallet"
      onClick={handleSubmit}
      disabled={isSubmitting}
    >
      {isSubmitting ? 'Saving...' : 'Save & Submit Details'}
    </motion.button>
</div>

    </div>
  )
}

export default SetWallet